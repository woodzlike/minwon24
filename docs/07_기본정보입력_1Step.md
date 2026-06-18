# 07. 기본정보입력 — 1Step (화면 006, 006_2, 007)

> 참조 스크린샷: `한부모_006.png`, `한부모_006_2_다음클릭후 이동시 팝업과 로딩.png`, `한부모_007.png`
> Step ID: `step-006`
> 4-Step 진행바: **1Step 신청인/대상자확인** 활성

---

## 화면 목적

신청인 기본 정보(신원, 연락처, 주소)와 가구원 정보를 입력하는 핵심 입력 폼.
**성명 input 자동 바인딩의 소스** 화면으로, 입력 즉시 전체 화면 동기화.

---

## 레이아웃 구조

```
┌─────────────────────────────────────────────────────┐
│ [헤더/GNB]                                          │
│ [4-Step 진행바 — 1Step 활성]                        │
├─────────────────────────────────────────────────────┤
│ 페이지 제목: 복지서비스신청 기본정보입력            │
├─────────────────────────────────────────────────────┤
│                                                     │
│ 한부모가족지원                                      │
│ ┌──────────────────────────────────────────────┐   │
│ │ [신청인·가구정보]  [서비스선택·대상자확인]    │   │
│ ├──────────────────────────────────────────────┤   │
│ │                                              │   │
│ │  온라인 신청 유의사항 (접힌 아코디언)         │   │
│ │                                              │   │
│ │  ── 신청인 ─────────────────── [가구원 밖보기]│   │
│ │  이름  [***        ] 주민등록번호 [확인]      │   │
│ │  출생  [선택▼]   성별 [선택▼]               │   │
│ │  출생국 [선택▼]   국적 [선택▼]              │   │
│ │  전화번호 [선택▼] [입력]    │               │   │
│ │  이메일   [아이디@mail ▼] [도메인선택▼]      │   │
│ │  주소  [우편번호] [검색] 시군구 주소 자동입력 │   │
│ │                                              │   │
│ │  ── 가구원 ─────────────────── [도움말 ▲]   │   │
│ │  가구원 정보 안내                            │   │
│ │  대상  [선택▼]  성명 [***] 신청인과의관계    │   │
│ │  주민번호 [    ] [확인]  □ 신청인 자녀수소 □ │   │
│ │  출생국 [선택▼]  국적 [선택▼]              │   │
│ │  주소  [우편번호] 시군구···                  │   │
│ │                                              │   │
│ │  [가구원 추가]                               │   │
│ │                                              │   │
│ │         [이전]  [임시 저장]  [다음]          │   │
│ └──────────────────────────────────────────────┘   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 탭 1: 신청인·가구정보

### 섹션 A — 신청인 정보

| 필드 | 타입 | 필수 | 비고 |
|------|------|------|------|
| 이름(성명) | text input | 필수 | `id="applicantName"` — **전체 바인딩 소스** |
| 주민등록번호 | text input (마스킹) | 필수 | [확인] 버튼으로 검증 |
| 출생 | select (연/월/일) | 필수 | 3개 드롭다운 |
| 성별 | select | 필수 | 남/여 |
| 출생국 | select | 선택 | 대한민국 기본값 |
| 국적 | select | 선택 | |
| 전화번호 | select + text | 필수 | 휴대전화/자택/직장 구분 |
| 이메일 | text + select | 선택 | 아이디 + 도메인 선택 |
| 주소 | 우편번호 + text (자동) | 필수 | 우편번호 검색 버튼 |

### HTML — 신청인 섹션
```html
<section class="applicant-section">
  <div class="section-header">
    <h3>신청인</h3>
    <button class="btn btn-outline btn-sm">가구원 밖보기</button>
  </div>

  <div class="form-grid">
    <!-- 성명 — 바인딩 소스 -->
    <div class="form-row">
      <label class="form-label required">이름</label>
      <div class="form-value">
        <input type="text" id="applicantName" class="form-input"
               placeholder="성명 입력" maxlength="20">
      </div>
      <label class="form-label required">주민등록번호</label>
      <div class="form-value">
        <input type="text" id="applicantRrn1" class="form-input w-90" placeholder="앞 6자리" maxlength="6">
        -
        <input type="password" id="applicantRrn2" class="form-input w-90" placeholder="뒤 7자리" maxlength="7">
        <button class="btn btn-outline btn-sm" id="btnVerifyRrn">확인</button>
      </div>
    </div>

    <!-- 출생/성별 -->
    <div class="form-row">
      <label class="form-label required">출생</label>
      <div class="form-value">
        <select class="form-select w-80" id="birthYear"><option value="">연도</option></select>
        <select class="form-select w-60" id="birthMonth"><option value="">월</option></select>
        <select class="form-select w-60" id="birthDay"><option value="">일</option></select>
      </div>
      <label class="form-label required">성별</label>
      <div class="form-value">
        <select class="form-select" id="applicantGender">
          <option value="">선택</option>
          <option value="M">남</option>
          <option value="F">여</option>
        </select>
      </div>
    </div>

    <!-- 전화번호 -->
    <div class="form-row">
      <label class="form-label required">전화번호</label>
      <div class="form-value">
        <select class="form-select w-100" id="phoneType">
          <option value="mobile">휴대전화 mail</option>
          <option value="home">자택</option>
          <option value="work">직장</option>
        </select>
        <input type="text" class="form-input" id="phoneNumber" placeholder="- 없이 입력" maxlength="11">
        <span class="field-note">+ 문자메세지(SMS)</span>
      </div>
    </div>

    <!-- 이메일 -->
    <div class="form-row">
      <label class="form-label">이메일</label>
      <div class="form-value">
        <input type="text" class="form-input w-120" id="emailId" placeholder="아이디">
        @
        <input type="text" class="form-input w-120" id="emailDomain" placeholder="도메인">
        <select class="form-select w-120" id="emailDomainSelect">
          <option value="">직접입력</option>
          <option value="gmail.com">gmail.com</option>
          <option value="naver.com">naver.com</option>
          <option value="daum.net">daum.net</option>
          <option value="kakao.com">kakao.com</option>
        </select>
        <span class="field-note">+ 문자메세지(SMS)</span>
      </div>
    </div>

    <!-- 주소 -->
    <div class="form-row">
      <label class="form-label required">주소</label>
      <div class="form-value address-group">
        <input type="text" class="form-input w-120" id="applicantZipcode" placeholder="우편번호" readonly>
        <button class="btn btn-outline btn-sm" id="btnAddrSearch">주소 검색</button>
        <input type="text" class="form-input full-width" id="applicantAddr1"
               placeholder="시군구 주소" readonly>
        <input type="text" class="form-input full-width" id="applicantAddr2"
               placeholder="서비스받을 주소 입력 후 주소 직접입력">
      </div>
    </div>
  </div>
</section>
```

---

### 섹션 B — 가구원 정보

| 필드 | 타입 | 필수 | 비고 |
|------|------|------|------|
| 대상 | select | 필수 | 자녀/부모/기타 등 |
| 성명 | text | 필수 | `data-bind="applicantName"` 표시 위치 (신청인 본인 행) |
| 신청인과의 관계 | select | 필수 | |
| 주민등록번호 | text (마스킹) | 필수 | [확인] 버튼 |
| 신청인 자녀수소 여부 | checkbox | 선택 | |
| 출생국 | select | 선택 | |
| 국적 | select | 선택 | |
| 주소 | 우편번호 + text | 필수 | |

```html
<section class="household-section">
  <div class="section-header">
    <h3>가구원</h3>
    <span class="notice-txt">* 가구원 정보를 추가하시기 바랍니다.</span>
    <button class="btn btn-outline btn-sm" id="btnHouseholdHelp">도움말 ▲</button>
  </div>

  <!-- 가구원 안내 (도움말 토글) -->
  <div class="household-help-area" id="householdHelp" style="display:none;">
    <p>* 가구원 등록 시 다음 기준에 따라 주민등록상 세대원 등을 포함하여 기입합니다.</p>
    <ul>
      <li>신청인 포함 세대원 모두 등록 (주민등록 기준)</li>
      <li>*신청인이 가구원이면 그 가구원을 대표로 추가 가능</li>
      <li>*신청인과 같은 주소지에 있는 자 포함</li>
    </ul>
  </div>

  <!-- 가구원 행 (동적 추가) -->
  <div class="household-member-list" id="householdList">
    <!-- 신청인 자신 행 (기본, 삭제 불가) -->
    <div class="household-member-row" data-member-idx="0">
      <div class="form-row">
        <label class="form-label required">대상</label>
        <select class="form-select"><option>선택</option></select>
        <label class="form-label">성명</label>
        <!-- 신청인 성명 바인딩 표시 위치 -->
        <span data-bind="applicantName" class="name-display-cell">성명</span>
        <label class="form-label required">신청인과의 관계</label>
        <select class="form-select"><option>신청인 본인</option></select>
      </div>
      <div class="form-row">
        <label class="form-label required">주민번호</label>
        <input type="text" class="form-input" placeholder="앞 6자리">
        - <input type="password" class="form-input" placeholder="뒤 7자리">
        <button class="btn btn-outline btn-sm">확인</button>
        <label class="form-check">
          <input type="checkbox"> 신청인 자녀수소 □
        </label>
      </div>
    </div>
  </div>

  <button class="btn btn-outline" id="btnAddMember">가구원 추가</button>
</section>
```

---

## 탭 2: 서비스선택·대상자확인

참조: `한부모_007.png`

```
신청 서비스: 한부모가족지원
신청인:      조승주  ← data-bind="applicantName"

대상 서비스 선택:
□ 교육비
□ 아동양육비
□ 추가아동양육비
□ 청소년한부모 자립지원
□ 생활보조금
□ 학용품비

[내용 확인]
```

```html
<div class="tab-panel" id="tab006-2">
  <div class="service-select-section">
    <div class="info-row">
      <span class="label">신청 서비스:</span>
      <span class="value">한부모가족지원</span>
    </div>
    <div class="info-row">
      <span class="label">신청인:</span>
      <span class="value" data-bind="applicantName">성명</span>
    </div>

    <h4>대상 서비스 선택</h4>
    <div class="service-check-list">
      <label class="form-check block">
        <input type="checkbox" name="service" value="edu"> 교육비
      </label>
      <label class="form-check block">
        <input type="checkbox" name="service" value="child_care"> 아동양육비
      </label>
      <label class="form-check block">
        <input type="checkbox" name="service" value="extra_care"> 추가아동양육비
      </label>
      <label class="form-check block">
        <input type="checkbox" name="service" value="youth"> 청소년한부모 자립지원
      </label>
      <label class="form-check block">
        <input type="checkbox" name="service" value="living"> 생활보조금
      </label>
      <label class="form-check block">
        <input type="checkbox" name="service" value="school_supply"> 학용품비
      </label>
    </div>

    <button class="btn btn-primary" id="btnServiceConfirm">내용 확인</button>
  </div>
</div>
```

---

## 하단 버튼

```html
<div class="btn-group-bottom">
  <button class="btn btn-secondary" id="btnStep006Prev">이전</button>
  <button class="btn btn-save"      id="btnStep006Save">임시 저장</button>
  <button class="btn btn-primary"   id="btnStep006Next">다음</button>
</div>
```

---

## 006_2: 다음 클릭 시 팝업 + 로딩바

참조: `한부모_006_2_다음클릭후 이동시 팝업과 로딩.png`

```javascript
$('#btnStep006Next').on('click', function () {
  // 필수 입력 검증
  if (!$('#applicantName').val().trim()) {
    Modal.alert({ message: '신청인 성명을 입력해 주세요.' });
    return;
  }

  // 이동 확인 팝업
  Modal.confirm({
    title: '확인',
    message: '다음화면으로 이동하시겠습니까?',
    onConfirm: function () {
      Modal.close();
      // 로딩 오버레이 표시
      Loading.show();
      setTimeout(function () {
        Loading.hide();
        saveStep006State();
        goToStep('008');
        updateStepProgress(2); // 2Step 활성화
      }, 1500);
    }
  });
});
```

---

## 데이터 매핑

| UI 요소 | appState 키 | Supabase 컬럼 |
|---------|-------------|---------------|
| 신청인 성명 | `applicant.name` | `applicants.name` |
| 신청인 주민번호 | `applicant.rrn` (마스킹) | `applicants.rrn_enc` |
| 신청인 전화번호 | `applicant.phone` | `applicants.phone` |
| 신청인 이메일 | `applicant.email` | `applicants.email` |
| 신청인 주소 | `applicant.address` | `applicants.address` |
| 가구원 목록 | `householdMembers[]` | `household_members` 테이블 |
| 선택 서비스 | `selectedServices[]` | `selected_services` 테이블 |

---

## 인터랙션 흐름

```
goToStep('006')
  → 탭1(신청인·가구정보) 기본 활성
  → 신청인 성명 input (#applicantName) 입력
       → $('[data-bind="applicantName"]').text(name) 전체 동기화
  → [가구원 추가] → 동적으로 가구원 행 append
  → 탭2 클릭 → 서비스선택 화면 (007)
  → [다음] 클릭
       → 유효성 검증
       → Modal.confirm ("다음화면으로 이동하시겠습니까?")
            → [확인] → Loading.show() → 1.5초 후 → goToStep('008')
  → [임시 저장] → localStorage 저장 후 알림
  → [이전] → goToStep('005')
```
