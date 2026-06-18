'use strict';

function initStep005() {
  // 탭 초기화
  initTabs('#tab-005');

  // 탭3 내 아코디언 초기화
  initAccordion('#tab-005');

  // 각 탭의 [확인] 버튼 → 1Step 진입
  $('#step-005').off('click.confirm').on('click.confirm', '.btn-tab-confirm', function() {
    updateStepProgress(1);
    goToStep('006');
  });
}
