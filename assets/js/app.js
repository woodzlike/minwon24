'use strict';

/* ===== 전역 상태 ===== */
const appState = {
  currentStep: null,
  applicantName: '',           // 성명 바인딩 소스
  membershipJoin: 'N',         // 복지멤버십 동시신청
  selectedServices: [],        // 선택된 급여 서비스
  consents: {},                // 동의 내역
  householdMembers: [],        // 가구원 목록
  schoolInfo: [],              // 학교 정보
  account: {},                 // 계좌 정보
  incomeAssets: [],            // 소득재산
  documents: [],               // 구비서류
  receiptNumber: null          // 접수번호 (제출 후)
};

/* ===== 화면 전환 ===== */
function goToStep(stepId) {
  $('#app-content .step-section').hide();
  const $target = $('#step-' + stepId);
  if ($target.length) {
    $target.show();
    appState.currentStep = stepId;
    window.scrollTo(0, 0);
    // 각 step 초기화 함수 호출
    // stepId '001' → initStep001, 'complete' → initStepComplete
    const suffix = isNaN(stepId[0])
      ? stepId.charAt(0).toUpperCase() + stepId.slice(1)
      : stepId.replace(/_/g, '');
    const initFn = window['initStep' + suffix];
    if (typeof initFn === 'function') initFn();
  }
}

/* ===== 4-Step 진행바 업데이트 ===== */
function updateStepProgress(activeStep) {
  if (activeStep > 0) {
    $('#step-progress').show();
  } else {
    $('#step-progress').hide();
    return;
  }
  $('.step-item').each(function() {
    const n = parseInt($(this).data('step'));
    $(this).removeClass('active done');
    if (n < activeStep) $(this).addClass('done');
    else if (n === activeStep) $(this).addClass('active');
  });
}

/* ===== 화면 전환 + 성명 바인딩 재연결 ===== */
const _origGoToStep = goToStep;

/* ===== 초기화 ===== */
$(function() {
  // 시작 화면: step-001
  goToStep('001');
  // 성명 바인딩은 goToStep 이후 input이 DOM에 있을 때 연결
  $(document).on('input', '#applicantName', function() {
    const name = $(this).val().trim() || '---';
    appState.applicantName = name;
    $('[data-bind="applicantName"]').text(name);
    $('[data-bind-val="applicantName"]').val(name);
  });
});
