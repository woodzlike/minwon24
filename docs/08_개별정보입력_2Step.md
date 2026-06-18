# 08. 개별정보입력 — 2Step (화면 008, 008_1, 008_2, 009, 010)

> 참조 스크린샷: `한부모_008.png`, `한부모_008_1_본인동의클릭시팝업.png`,
>   `한부모_008_2_필수동의체크팝업.png`, `한부모_009.png`, `한부모_010.png`
> Step ID: `step-008`
> 4-Step 진행바: **2Step 신청서작성** 활성

---

## 화면 목적

신청인·가구원의 정보제공 동의, 금융정보 동의, 학교정보, 계좌정보를 입력.
3개 탭(정보제공동의 / 가구원동의확인 / 계좌정보)과 별도 학교정보 섹션으로 구성.

---

## 레이아웃 구조

```
┌─────────────────────────────────────────────────────┐
│ [헤더/GNB]                                          │
│ [4-Step 진행바 — 2Step 활성]                        │
├─────────────────────────────────────────────────────┤
│ 복지서비스신청 개별정보입력                         │
├─────────────────────────────────────────────────────┤
│ 한부모가족지원                                      │
│ ┌────────────────────────────────────────────────┐  │
│ │ [정보제공동의] [가구원동의확인] [계좌정보]     │  │
│ ├────────────────────────────────────────────────┤  │
│ │ 탭별 내용 (아래 상세 참조)                     │  │
│ └────────────────────────────────────────────────┘  │
│         [이전]  [임시 저장]  [다음]                 │
└─────────────────────────────────────────────────────┘
```

---

## 탭 1: 정보제공동의

참조: `한부모_008.png`

### 상단 안내 영역
```
사회보장급여의 이용·제공 및 수급권자 발굴에 관한 법률 제42조에 따라
정보제공동의를 받고 있습니다.
...
```

### 동의서 섹션 A — 사회보장급여 제공 관련 조사·질문에 대한 동의

```html
<div class="consent-block">
  <div class="consent-block-header">
    <h4>사회보장급여 제공 관련 조사·질문에 대한 동의</h4>
    <span class="badge-required">필수</span>
  </div>
  <div class="consent-content">
    <p>
      1.동의 내용: <br>
      사회보장급여의 이용·제공 및 수급권자 발굴에 관한 법률 제40조에 따라 ---
      고용보험, 건강보험, 국민연금, 자동차보험 등 금융 정보 등을 조사할 수 있습니다.
    </p>
    <p>
      2.동의 거부 및 불이익: <br>
      동의를 거부하실 수 있으나 이 경우 급여 신청이 어려울 수 있습니다.
    </p>
  </div>
  <div class="consent-sign-row">
    <table class="consent-sign-table">
      <thead>
        <tr>
          <th>이름</th>
          <th>동의 일자</th>
          <th>금융정보 동의 및 동의 여부</th>
          <th>— 금융정보동의 확인 여부 —</th>
          <th>본인동의</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td data-bind="applicantName">성명</td>
          <td class="consent-date"><!-- moment().format('YYYY-MM-DD HH:mm') --></td>
          <td>
            <label class="form-check">
              <input type="radio" name="financeConsent0" value="Y"> 동의
            </label>
            <label class="form-check">
              <input type="radio" name="financeConsent0" value="N"> 동의안함
            </label>
          </td>
          <td>
            <label class="form-check">
              <input type="radio" name="financeCheck0" value="Y"> 동의
            </label>
            <label class="form-check">
              <input type="radio" name="financeCheck0" value="N"> 동의안함
            </label>
          </td>
          <td>
            <button class="btn btn-outline btn-sm btn-personal-consent"
                    data-member-idx="0">본인동의하기</button>
          </td>
        </tr>
        <!-- 가구원 추가 시 행 동적 추가 -->
      </tbody>
    </table>
  </div>
</div>
```

### 동의서 섹션 B — 금융정보등의 제공에 대한 동의

```html
<div class="consent-block">
  <div class="consent-block-header">
    <h4>금융정보등의 제공에 대한 동의</h4>
    <span class="badge-required">필수</span>
  </div>

  <!-- 금융정보동의 본문 -->
  <div class="consent-content">
    <p>수급권자 금융 정보 제공 동의 ---</p>

    <h5>수급자의 금융정보 동의 항목 안내</h5>
    <p>
      이 신청으로 제공되는 금융정보는 다음과 같습니다:
      ---수급자의 금융재산, 금융소득 정보---
    </p>

    <h5>가구원별 금융정보 동의</h5>
    <!-- 008.png 하단 동의 테이블 -->
    <table class="consent-finance-table">
      <thead>
        <tr>
          <th>이름</th>
          <th>동의 일자</th>
          <th>금융정보 동의 및 동의 여부</th>
          <th>본인동의</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td data-bind="applicantName">성명</td>
          <td id="financeConsentDate">---</td>
          <td>
            <label class="form-check">
              <input type="radio" name="financeConsent_fin0" value="Y"> 동의
            </label>
            <label class="form-check">
              <input type="radio" name="financeConsent_fin0" value="N"> 동의안함
            </label>
          </td>
          <td>
            <button class="btn btn-outline btn-sm btn-personal-consent"
                    data-type="finance">본인동의하기</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- 008.png 최하단 — 가구원 금융정보 동의 여부 섹션 -->
  <div class="family-finance-consent">
    <h5>가구원별 금융정보동의 확인 여부</h5>
    <div class="finance-consent-row">
      <span class="label">이름 <span data-bind="applicantName">성명</span></span>
      <span class="label">동의 일자 (YYYY-MM-DD HH:mm)</span>
      <div class="radio-group">
        <label class="form-check">
          <input type="radio" name="familyFinance" value="Y"> 동의
        </label>
        <label class="form-check">
          <input type="radio" name="familyFinance" value="N"> 동의안함
        </label>
      </div>
      <button class="btn btn-outline btn-sm">본인동의하기</button>
    </div>
  </div>
</div>
```

---

## 008_1: 본인동의 클릭 시 팝업

참조: `한부모_008_1_본인동의클릭시팝업.png`

새창(팝업 윈도우)으로 열림. 사회보장정보원 내 동의 페이지 형태.

```javascript
$('.btn-personal-consent').on('click', function () {
  const name = $('#applicantName').val().trim() || '성명';
  openConsentWindow(name);
});

function openConsentWindow(name) {
  const content = `
    <!DOCTYPE html>
    <html lang="ko">
    <head><meta charset="UTF-8"><title>본인동의</title></head>
    <body style="font-family: sans-serif; padding: 20px;">
      <h2>가족정보제공동의서</h2>
      <table border="1" cellpadding="8" style="border-collapse:collapse; width:100%;">
        <tr>
          <th>이름</th>
          <th>동의 일자</th>
        </tr>
        <tr>
          <td>${name}</td>
          <td id="consentDateDisplay"></td>
        </tr>
      </table>
      <script>
        document.getElementById('consentDateDisplay').textContent =
          new Date().toISOString().slice(0,16).replace('T',' ');
      </script>
      <p style="margin-top:20px;">
        본인은 위 내용에 대하여 동의합니다.
      </p>
      <button onclick="window.close()">확인</button>
    </body>
    </html>
  `;
  const w = window.open('', 'consentWin', 'width=700,height=500,scrollbars=yes');
  w.document.write(content);
  w.document.close();
}
```

---

## 008_2: 필수 동의 미체크 알림 팝업

참조: `한부모_008_2_필수동의체크팝업.png`

```
┌──────────────────────────────────────────────┐
│ 알림                                   X     │
├──────────────────────────────────────────────┤
│ 개인정보 수집·활용 동의(필수)에              │
│ 동의하지 않으셨습니다.                       │
│                                              │
│                        [확인]               │
└────────────────────────────────────────────┘
```

```javascript
function validateConsentTab() {
  const requiredConsents = $('input[name^="financeConsent"]:checked[value="Y"]');
  if (requiredConsents.length === 0) {
    Modal.alert({
      title: '알림',
      message: '개인정보 수집·활용 동의(필수)에 동의하지 않으셨습니다.',
      onConfirm: function () { /* 닫기 */ }
    });
    return false;
  }
  return true;
}
```

---

## 탭 2: 가구원동의확인

참조: `한부모_009.png`

### 학교정보 섹션

```
서비스: 한부모가족지원   신청인: ***   ← data-bind
```

| 필드 | 타입 | 필수 | 비고 |
|------|------|------|------|
| 학교구분 | select | 필수 | 학교급(초/중/고/대) |
| 학교명 | text + 조회버튼 | 필수 | |
| 학년 | select | 필수 | |

```html
<div class="tab-panel" id="tab008-2">
  <div class="school-info-section">
    <div class="info-row">
      <span class="label">서비스:</span>
      <span class="value">한부모가족지원</span>
      <span class="label ml-20">신청인:</span>
      <span class="value" data-bind="applicantName">성명</span>
    </div>

    <div class="form-grid">
      <div class="form-row">
        <label class="form-label required">학교구분</label>
        <select class="form-select" id="schoolLevel">
          <option value="">선택</option>
          <option value="elem">초등학교</option>
          <option value="mid">중학교</option>
          <option value="high">고등학교</option>
          <option value="univ">대학교</option>
        </select>
        <button class="btn btn-outline btn-sm" id="btnSchoolSearch">조회</button>
      </div>

      <div class="form-row">
        <label class="form-label required">학교명</label>
        <input type="text" class="form-input" id="schoolName"
               placeholder="학교명 입력 후 조회" readonly>
      </div>

      <div class="form-row">
        <label class="form-label required">학년</label>
        <select class="form-select" id="schoolGrade">
          <option value="">선택</option>
          <option value="1">1학년</option>
          <option value="2">2학년</option>
          <option value="3">3학년</option>
          <option value="4">4학년</option>
        </select>
      </div>
    </div>
  </div>
</div>
```

---

## 탭 3: 계좌정보

참조: `한부모_010.png`

```
서비스: 한부모가족지원   신청인: ***   ← data-bind
```

| 필드 | 타입 | 필수 | 비고 |
|------|------|------|------|
| 예금주명 | text | 필수 | 기본값: 신청인 성명 자동 입력(`data-bind-val`) |
| 금융기관 | select | 필수 | 은행 목록 |
| 계좌번호 | text | 필수 | - 없이 입력 |
| 계좌 확인 | button | — | 계좌 유효성 조회 |

```html
<div class="tab-panel" id="tab008-3">
  <div class="account-section">
    <div class="info-row">
      <span class="label">서비스:</span>
      <span class="value">한부모가족지원</span>
      <span class="label ml-20">신청인:</span>
      <span class="value" data-bind="applicantName">성명</span>
    </div>

    <div class="form-grid">
      <div class="form-row">
        <label class="form-label required">예금주명</label>
        <!-- 신청인 성명 자동 채우기 (input값 바인딩) -->
        <input type="text" class="form-input" id="accountHolder"
               data-bind-val="applicantName" placeholder="예금주명">
        <label class="form-label required">금융기관</label>
        <select class="form-select" id="bankCode">
          <option value="">선택</option>
          <option value="KB">국민은행</option>
          <option value="NH">농협은행</option>
          <option value="SH">신한은행</option>
          <option value="WR">우리은행</option>
          <option value="HN">하나은행</option>
          <option value="IBK">기업은행</option>
          <option value="POST">우체국</option>
        </select>
      </div>

      <div class="form-row">
        <label class="form-label required">계좌번호</label>
        <input type="text" class="form-input" id="accountNumber"
               placeholder="- 없이 입력" maxlength="20">
        <button class="btn btn-outline btn-sm" id="btnVerifyAccount">계좌 확인</button>
      </div>
    </div>
  </div>
</div>
```

---

## 하단 버튼

```html
<div class="btn-group-bottom">
  <button class="btn btn-secondary" id="btnStep008Prev">이전</button>
  <button class="btn btn-save"      id="btnStep008Save">임시 저장</button>
  <button class="btn btn-primary"   id="btnStep008Next">다음</button>
</div>
```

---

## 데이터 매핑

| UI 요소 | appState 키 | Supabase 컬럼 |
|---------|-------------|---------------|
| 정보제공동의 동의여부 | `consents.infoProvide` | `consents.info_provide_agree` |
| 금융정보동의 동의여부 | `consents.financeInfo` | `consents.finance_info_agree` |
| 동의 일시 | 자동 생성 | `consents.agreed_at` |
| 학교구분 | `schoolInfo.level` | `school_info.level` |
| 학교명 | `schoolInfo.name` | `school_info.name` |
| 학년 | `schoolInfo.grade` | `school_info.grade` |
| 예금주명 | `account.holderName` | `accounts.holder_name` |
| 금융기관코드 | `account.bankCode` | `accounts.bank_code` |
| 계좌번호 | `account.number` | `accounts.account_number` |

---

## 인터랙션 흐름

```
goToStep('008')
  → 탭1(정보제공동의) 기본 활성
  → [본인동의하기] 클릭 → 새창 팝업 (openConsentWindow)
  → [다음] 클릭
       → validateConsentTab() 검증
            ├─ 미동의 → Modal.alert("개인정보 수집·활용 동의(필수)에 동의하지 않으셨습니다.")
            └─ 통과 → saveStep008State() → goToStep('011')
                                           updateStepProgress(3) // 3Step 활성화
  → [이전] → goToStep('006')
```
