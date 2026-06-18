# 11. 데이터 모델 — Supabase 스키마 (문서화 전용)

> 실제 Supabase 연결은 이번 단계에서 구현하지 않음.
> 이 파일은 향후 연동 시 참조할 테이블 스키마 SQL 문서.
> 코드에는 `/* TODO: Supabase INSERT */` 주석으로 연결 지점 표시.

---

## ERD 요약

```
applications (신청 헤더)
  └── applicants (신청인 1:1)
  └── household_members (가구원 1:N)
  └── selected_services (선택서비스 1:N)
  └── consents (동의내역 1:1)
  └── accounts (계좌 1:1)
  └── school_info (학교정보 1:N, 가구원별)
  └── income_assets (소득재산 1:N, 가구원별)
  └── documents (구비서류 1:N)
```

---

## CREATE TABLE SQL

### 1. applications — 신청 헤더

```sql
CREATE TABLE applications (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  receipt_number    TEXT UNIQUE,                  -- 접수번호 (제출 후 발급)
  service_code      TEXT NOT NULL DEFAULT 'SINGLE_PARENT', -- 한부모가족지원
  status            TEXT NOT NULL DEFAULT 'draft' -- draft | submitted | reviewing | completed
                    CHECK (status IN ('draft','submitted','reviewing','completed')),
  membership_join   BOOLEAN DEFAULT FALSE,        -- 복지멤버십 동시신청 여부
  started_at        TIMESTAMPTZ DEFAULT NOW(),
  submitted_at      TIMESTAMPTZ,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 2. applicants — 신청인

```sql
CREATE TABLE applicants (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id    UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  name              TEXT NOT NULL,                -- 성명
  rrn_enc           TEXT,                         -- 주민등록번호 (암호화 필수)
  birth_year        INT,
  birth_month       INT,
  birth_day         INT,
  gender            CHAR(1) CHECK (gender IN ('M','F')),
  birth_country     TEXT DEFAULT '대한민국',
  nationality       TEXT DEFAULT '대한민국',
  phone_type        TEXT,                         -- mobile | home | work
  phone             TEXT,
  email             TEXT,
  zipcode           TEXT,
  address1          TEXT,                         -- 시군구 주소
  address2          TEXT,                         -- 상세주소
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 3. household_members — 가구원

```sql
CREATE TABLE household_members (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id    UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  member_type       TEXT,                         -- 자녀 | 부모 | 기타
  name              TEXT NOT NULL,
  relationship      TEXT NOT NULL,                -- 신청인과의 관계
  rrn_enc           TEXT,                         -- 주민등록번호 (암호화)
  is_applicant_child_home BOOLEAN DEFAULT FALSE,  -- 신청인 자녀수소 여부
  birth_country     TEXT DEFAULT '대한민국',
  nationality       TEXT DEFAULT '대한민국',
  zipcode           TEXT,
  address1          TEXT,
  address2          TEXT,
  seq               INT DEFAULT 0,                -- 정렬 순서
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 4. selected_services — 선택 서비스

```sql
CREATE TABLE selected_services (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id    UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  service_code      TEXT NOT NULL,
  -- edu: 교육비, child_care: 아동양육비, extra_care: 추가아동양육비
  -- youth: 청소년한부모자립지원, living: 생활보조금, school_supply: 학용품비
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 5. consents — 동의내역

```sql
CREATE TABLE consents (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id        UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  -- 개인정보활용안내 (004)
  unique_id_agree       BOOLEAN DEFAULT FALSE,    -- 고유식별정보 동의
  sensitive_agree       BOOLEAN DEFAULT FALSE,    -- 민감정보 동의
  personal_agree        BOOLEAN DEFAULT FALSE,    -- 개인정보수집 동의
  third_party_agree     BOOLEAN DEFAULT FALSE,    -- 제3자제공 동의 (선택)
  -- 개별정보입력 (008)
  info_provide_agree    BOOLEAN DEFAULT FALSE,    -- 사회보장급여 정보제공 동의
  finance_info_agree    BOOLEAN DEFAULT FALSE,    -- 금융정보 동의
  agreed_at             TIMESTAMPTZ,
  created_at            TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 6. accounts — 계좌정보

```sql
CREATE TABLE accounts (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id    UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  holder_name       TEXT NOT NULL,               -- 예금주명
  bank_code         TEXT NOT NULL,               -- 은행코드 (KB, NH, SH, ...)
  account_number    TEXT NOT NULL,               -- 계좌번호
  verified          BOOLEAN DEFAULT FALSE,       -- 계좌 확인 여부
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 7. school_info — 학교정보

```sql
CREATE TABLE school_info (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id    UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  member_id         UUID REFERENCES household_members(id),  -- 해당 가구원 (NULL이면 신청인)
  level             TEXT,                         -- elem | mid | high | univ
  name              TEXT,                         -- 학교명
  grade             INT,                          -- 학년
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 8. income_assets — 소득재산

```sql
CREATE TABLE income_assets (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id    UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  member_id         UUID REFERENCES household_members(id),  -- NULL이면 신청인
  income_type       TEXT,                         -- no | yes | none (해당없음/근로사업/무소득)
  labor_income      NUMERIC(15,0) DEFAULT 0,      -- 근로/사업소득
  real_estate       NUMERIC(15,0) DEFAULT 0,      -- 부동산
  debt              NUMERIC(15,0) DEFAULT 0,      -- 부채
  other_income      NUMERIC(15,0) DEFAULT 0,      -- 기타소득
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 9. documents — 구비서류

```sql
CREATE TABLE documents (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id    UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  doc_type          TEXT,                         -- 서류 종류
  file_name         TEXT,                         -- 원본 파일명
  storage_path      TEXT,                         -- Supabase Storage 경로
  file_size         INT,                          -- bytes
  mime_type         TEXT,
  is_gov_provided   BOOLEAN DEFAULT FALSE,        -- 정부제공 여부
  uploaded_at       TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 인덱스

```sql
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applicants_app_id ON applicants(application_id);
CREATE INDEX idx_household_app_id ON household_members(application_id);
CREATE INDEX idx_consents_app_id ON consents(application_id);
CREATE INDEX idx_income_app_id ON income_assets(application_id);
CREATE INDEX idx_documents_app_id ON documents(application_id);
```

---

## RLS (Row Level Security) 정책 — 향후 구현 시

```sql
-- 신청 테이블 예시 (인증 사용자 자신의 레코드만 접근)
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "사용자 본인 신청만 조회"
  ON applications FOR SELECT
  USING (auth.uid() = user_id);  -- applicants 또는 별도 user_id 컬럼 필요

CREATE POLICY "사용자 본인 신청만 입력"
  ON applications FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

---

## Supabase Storage 버킷

```
버킷명: welfare-documents
접근 제어: private (인증 사용자만 접근)
경로 구조: {application_id}/{doc_type}/{file_name}
최대 파일 크기: 5MB
허용 MIME: image/jpeg, image/gif, image/png, application/pdf
```

---

## 코드 연결 지점 (TODO 주석 목록)

`assets/js/app.js` 내 아래 위치에 Supabase 클라이언트 초기화 및 INSERT 추가:

| 위치 | 작업 |
|------|------|
| `step01.js` 서비스 선택 저장 | `TODO: Supabase INSERT — applications (draft)` |
| `step02_03.js` 복지멤버십 선택 | `TODO: Supabase UPDATE — applications.membership_join` |
| `step04.js` 동의 저장 | `TODO: Supabase INSERT — consents` |
| `step06_07.js` 기본정보 저장 | `TODO: Supabase INSERT — applicants, household_members, selected_services` |
| `step08_09_10.js` 개별정보 저장 | `TODO: Supabase UPDATE — consents, INSERT — school_info, accounts` |
| `step11_12.js` 구비서류 저장 | `TODO: Supabase INSERT — income_assets, documents` |
| `step11_12.js` 제출하기 | `TODO: Supabase UPDATE — applications.status = 'submitted', submitted_at = NOW()` |
