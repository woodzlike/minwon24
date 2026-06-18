# 09. 구비서류등록 — 3Step (화면 011, 012)

> 참조 스크린샷: `한부모_011.png`, `한부모_012.png`
> Step ID: `step-011`
> 4-Step 진행바: **3Step 구비서류제출/정보** 활성

---

## 화면 목적

소득·재산 신고 및 구비서류를 등록/제출하는 단계.
탭 2개(소득재산신고 / 구비서류제출정보)로 구성.

---

## 레이아웃 구조

```
┌─────────────────────────────────────────────────────┐
│ [헤더/GNB]                                          │
│ [4-Step 진행바 — 3Step 활성]                        │
├─────────────────────────────────────────────────────┤
│ 복지서비스신청 구비서류등록                         │
├─────────────────────────────────────────────────────┤
│ 한부모가족지원                                      │
│ ┌────────────────────────────────────────────────┐  │
│ │ [소득재산신고2]  [구비서류제출정보]             │  │
│ ├────────────────────────────────────────────────┤  │
│ │ (탭별 내용)                                    │  │
│ └────────────────────────────────────────────────┘  │
│         [이전]  [임시 저장]  [다음]                 │
└─────────────────────────────────────────────────────┘
```

---

## 탭 1: 소득재산신고 (소득재산신고2)

참조: `한부모_011.png`

### 상단 안내

```html
<div class="notice-box">
  <ul>
    <li>주소 이력이나 금융 정보 등 아래 내용을 확인하시기 바랍니다.</li>
    <li>소득, 재산 및 금융 정보 등은 공적 자료를 통해 확인됩니다.</li>
    <li>고의로 허위 신고하실 경우 형사 처벌 등 불이익을 받으실 수 있습니다.</li>
    <li>
      <span class="text-danger">소득과 재산(부채 포함)을 있는 그대로 작성하셔야 합니다.</span>
      필요 구비서류 안내
      <ul>
        <li>주민등록등본/초본</li>
        <li>가족관계증명서</li>
        <li>건강보험료 납부 확인서</li>
        <li>소득 관련 서류 (근로소득원천징수영수증, 사업소득 등)</li>
        <li>재산 관련 서류 (---)</li>
        <li>부채 관련 서류 (---)</li>
        <li>기타 지자체 요청 서류</li>
      </ul>
    </li>
  </ul>
</div>
```

---

### 소득재산 신고 대상자 섹션

```html
<section class="income-section">
  <h4>소득재산 신고 대상자 <span class="required-mark">* 필수 입력</span></h4>

  <div class="member-income-row">
    <table class="income-table">
      <thead>
        <tr>
          <th>성명</th>
          <th>해사멤버십(앱) 정보를 활용한 정보 확인 제공</th>
          <th>부재사(앱) 이용 가능 및 명세를 확인</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td data-bind="applicantName">성명</td>
          <td>
            <!-- 실제 값 불명확 -->
            <span class="text-obscured">--- 합</span>
            <span class="text-obscured">--- 원</span>
          </td>
          <td>
            <span class="text-obscured">--- 합</span>
            <span class="text-obscured">--- 원</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
```

---

### 소득재산(세부사항) 섹션

```html
<section class="income-detail-section">
  <h4>소득재산(세부사항)</h4>

  <div class="notice-box notice-yellow">
    <p>
      아래의 항목 중 해당하는 항목의 금액을 입력하여 주십시오.
      조회된 공적 자료 내용과 다를 경우 직접 수정하여 주시기 바랍니다.
    </p>
  </div>

  <!-- 소득재산(유형별) 라디오 -->
  <div class="form-row">
    <label class="form-label required">소득 사유 및 재원 선별</label>
    <div class="radio-group">
      <label class="form-check">
        <input type="radio" name="incomeType" value="no"> 해당 없음
      </label>
      <label class="form-check">
        <input type="radio" name="incomeType" value="yes"> 근로/사업소득
      </label>
      <label class="form-check">
        <input type="radio" name="incomeType" value="none"> 무소득
      </label>
    </div>
  </div>
</section>
```

---

### 소득재산 (가구원별) 섹션

```html
<section class="income-family-section">
  <h4>소득재산 <span class="required-mark">* 필수 입력</span></h4>

  <div class="member-label">성명 <span data-bind="applicantName">성명</span></div>

  <table class="income-family-table">
    <thead>
      <tr>
        <th>구분</th>
        <th>해사멤버십(앱) 정보를 활용한 정보 제공 합</th>
        <th>부재사(앱) 이용 가능 및 명세를 확인 합(부채 등)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>전 금세 노득</td>
        <td>
          <input type="number" class="form-input w-100"> 원
          <span class="text-obscured">소득자료 가지 이용 안내</span>
        </td>
        <td>
          <input type="number" class="form-input w-100"> 원
        </td>
      </tr>
      <tr>
        <td>부동산보증</td>
        <td>
          <input type="number" class="form-input w-100"> 원
        </td>
        <td>
          <input type="number" class="form-input w-100"> 원
        </td>
      </tr>
      <tr>
        <td>부채, 세 및 각 자산 금액</td>
        <td>
          <input type="number" class="form-input w-100"> 원
        </td>
        <td>
          <input type="number" class="form-input w-100"> 원
        </td>
      </tr>
    </tbody>
  </table>
</section>
```

---

## 탭 2: 구비서류제출정보

참조: `한부모_012.png`

### 상단 안내

```html
<div class="notice-box">
  <ul>
    <li>첨부파일은 일반파일로 제출하시기 바랍니다.</li>
    <li>첨부파일은 용량 제한이 있습니다 (파일당 5MB 이하).</li>
    <li>지원파일 형식: JPG, JPEG, GIF, PNG, PDF (각 5MB 이내)</li>
    <li>
      첨부파일 합계 용량 제한 ---
      제출 가능한 파일 형식: JPG, JPEG, GIF, PNG, PDF
    </li>
    <li>정부에서 자료를 제출받는 서류 목록에 있는 서류는 별도로 제출하지 않아도 됩니다.</li>
    <li>
      업로드된 파일은 신청 처리 후 관리 부서에서 확인하게 되며 필요 시 추가 안내를 드릴 수 있습니다.
    </li>
  </ul>
</div>
```

### 정부서류 안내 영역

```html
<div class="gov-doc-section">
  <h4>첨부서류</h4>
  <div class="empty-notice">
    <p>첨부할 서류가 없습니다.<br>제출하시기 바랍니다.</p>
  </div>
</div>
```

---

## 하단 버튼

```html
<div class="btn-group-bottom">
  <button class="btn btn-secondary" id="btnStep011Prev">이전</button>
  <button class="btn btn-save"      id="btnStep011Save">임시 저장</button>
  <button class="btn btn-primary"   id="btnStep011Submit">제출하기</button>
</div>
```

### [제출하기] 동작
```javascript
$('#btnStep011Submit').on('click', function () {
  Modal.confirm({
    title: '확인',
    message: '신청서를 제출하시겠습니까?<br>제출 후에는 수정이 불가합니다.',
    onConfirm: function () {
      Modal.close();
      Loading.show();
      setTimeout(function () {
        // TODO: Supabase INSERT — applications, applicants, household_members, consents, accounts, school_info, income_assets, documents
        saveAllToLocalStorage();
        Loading.hide();
        goToStep('complete');
        updateStepProgress(4); // 4Step 완료
      }, 2000);
    }
  });
});
```

---

## 데이터 매핑

| UI 요소 | appState 키 | Supabase 컬럼 |
|---------|-------------|---------------|
| 소득 유형 | `income.type` | `income_assets.income_type` |
| 근로소득 금액 | `income.laborAmount` | `income_assets.labor_income` |
| 부동산 금액 | `income.realEstateAmount` | `income_assets.real_estate` |
| 부채 금액 | `income.debtAmount` | `income_assets.debt` |
| 첨부파일 | `documents[]` | `documents` 테이블 |

---

## 인터랙션 흐름

```
goToStep('011')
  → 탭1(소득재산신고) 기본 활성
  → 소득재산 정보 입력
  → 탭2(구비서류제출정보) 클릭 → 첨부파일 영역 표시
  → [제출하기] 클릭
       → Modal.confirm ("신청서를 제출하시겠습니까?")
            → [확인] → Loading.show() → 2초 → saveAll → goToStep('complete')
  → [이전] → goToStep('008')
```
