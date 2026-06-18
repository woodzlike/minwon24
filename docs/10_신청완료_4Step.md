# 10. 신청완료 — 4Step (자체 설계)

> 참조 스크린샷: 없음 (스크린샷 미제공 → 복지로 일반 패턴으로 자체 설계)
> Step ID: `step-complete`
> 4-Step 진행바: **4Step 신청완료** 활성

---

## 화면 목적

신청서 제출 완료 후 접수 완료를 안내하는 마지막 화면.
접수번호 표시, 처리 절차 안내, 확인 방법을 제공.

---

## 레이아웃 구조

```
┌─────────────────────────────────────────────────────┐
│ [헤더/GNB]                                          │
│ [4-Step 진행바 — 4Step 완료 활성]                   │
├─────────────────────────────────────────────────────┤
│                                                     │
│  복지서비스신청 신청완료                            │
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │               ✓ 신청이 완료되었습니다         │  │
│  │                                              │  │
│  │  접수번호: 2024-00000-0000                   │  │
│  │  신청일시: YYYY-MM-DD HH:mm                  │  │
│  │  서비스명: 한부모가족지원                     │  │
│  │  신청인:   [applicantName]                   │  │
│  │                                              │  │
│  │  처리 절차 안내                              │  │
│  │  1. 접수 완료                    ✓ 완료       │  │
│  │  2. 담당자 검토 (약 7~14일 소요)  ○ 대기중   │  │
│  │  3. 결정 통보                    ○ 대기중    │  │
│  │                                              │  │
│  │  결과 확인 방법:                             │  │
│  │  · 복지로 홈페이지 > 서비스 신청 > 나의 신청  │  │
│  │  · 문의: 사회보장정보원 (129)                │  │
│  │                                              │  │
│  │  [처음으로]          [나의 신청 확인]        │  │
│  └──────────────────────────────────────────────┘  │
│                                                     │
├─────────────────────────────────────────────────────┤
│ [만족도 조사]                                       │
├─────────────────────────────────────────────────────┤
│ [푸터]                                              │
└─────────────────────────────────────────────────────┘
```

---

## HTML 구조

```html
<div id="step-complete" class="step-container">
  <div class="page-title-area">
    <h2>복지서비스신청 신청완료</h2>
  </div>

  <div class="complete-box">
    <div class="complete-icon">
      <span class="icon-check">✓</span>
    </div>
    <h3 class="complete-title">신청이 완료되었습니다.</h3>

    <div class="complete-info-table">
      <table>
        <tr>
          <th>접수번호</th>
          <td id="receiptNumber">---</td>
        </tr>
        <tr>
          <th>신청일시</th>
          <td id="receiptDate">---</td>
        </tr>
        <tr>
          <th>서비스명</th>
          <td>한부모가족지원</td>
        </tr>
        <tr>
          <th>신청인</th>
          <td data-bind="applicantName">성명</td>
        </tr>
      </table>
    </div>

    <div class="process-guide">
      <h4>처리 절차 안내</h4>
      <ol class="process-steps">
        <li class="done">접수 완료</li>
        <li class="waiting">담당자 검토 (약 7~14일 소요)</li>
        <li class="waiting">결정 통보</li>
      </ol>
    </div>

    <div class="confirm-guide">
      <h4>결과 확인 방법</h4>
      <ul>
        <li>복지로 홈페이지 &gt; 서비스 신청 &gt; 나의 신청</li>
        <li>문의: 사회보장정보원 (전화 129)</li>
      </ul>
    </div>

    <div class="btn-group-bottom">
      <button class="btn btn-secondary" id="btnGoHome">처음으로</button>
      <button class="btn btn-primary"   id="btnMyApp">나의 신청 확인</button>
    </div>
  </div>
</div>
```

---

## JS 처리 (step13.js)

```javascript
function initStepComplete() {
  // 접수번호 생성 (로컬 데모용)
  const receiptNum = generateReceiptNumber();
  const now = moment().format('YYYY-MM-DD HH:mm');

  $('#receiptNumber').text(receiptNum);
  $('#receiptDate').text(now);

  // 성명 바인딩 갱신
  $('[data-bind="applicantName"]').text(appState.applicant?.name || '성명');

  // 처음으로 → 페이지 새로고침 or step-001으로
  $('#btnGoHome').on('click', function () {
    if (confirm('처음 화면으로 이동하면 입력 내용이 초기화됩니다. 이동하시겠습니까?')) {
      location.reload();
    }
  });

  // 나의 신청 확인 → 데모이므로 알림 처리
  $('#btnMyApp').on('click', function () {
    Modal.alert({
      title: '안내',
      message: '복지로 홈페이지에서 신청 현황을 확인하실 수 있습니다.'
    });
  });
}

// 데모용 접수번호 생성
function generateReceiptNumber() {
  const y = new Date().getFullYear();
  const r1 = String(Math.floor(Math.random() * 90000) + 10000);
  const r2 = String(Math.floor(Math.random() * 9000) + 1000);
  return `${y}-${r1}-${r2}`;
}
```

---

## CSS

```css
.complete-box {
  max-width: 700px;
  margin: 40px auto;
  padding: 40px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  text-align: center;
}

.complete-icon .icon-check {
  display: inline-block;
  width: 60px; height: 60px;
  line-height: 60px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  font-size: 28px;
}

.complete-title {
  font-size: 22px;
  margin: 20px 0;
  color: var(--color-primary);
}

.complete-info-table table {
  margin: 0 auto 30px;
  text-align: left;
  border-collapse: collapse;
}

.complete-info-table th {
  padding: 8px 20px 8px 0;
  color: #666;
  font-weight: normal;
  white-space: nowrap;
}

.complete-info-table td {
  padding: 8px 0;
  font-weight: 600;
}

.process-steps {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 0;
  margin: 20px 0;
}

.process-steps li {
  padding: 8px 16px;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  font-size: 14px;
}

.process-steps li.done {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
}

.process-steps li.waiting {
  background: #f0f0f0;
  color: #999;
}
```

---

## 데이터 매핑

| UI 요소 | 소스 | Supabase |
|---------|------|----------|
| 접수번호 | 클라이언트 생성 (데모) | `applications.receipt_number` (실제 서버 발급) |
| 신청일시 | `moment()` | `applications.submitted_at` |
| 신청인 성명 | `appState.applicant.name` | — |
