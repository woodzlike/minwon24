'use strict';

function initStep004() {
  const $section = $('#step-004');

  // 개별 체크 → 전체동의 연동
  $section.off('change.consent').on('change.consent', '.consent-chk', function() {
    const total = $section.find('.consent-chk').length;
    const checked = $section.find('.consent-chk:checked').length;
    $('#consentAll').prop('checked', total === checked);
  });

  // 전체동의 → 개별 체크 연동
  $('#consentAll').off('change.all').on('change.all', function() {
    $section.find('.consent-chk').prop('checked', this.checked);
  });

  // [이전]
  $('#btnStep004Prev').off('click.prev').on('click.prev', function() {
    goToStep('001');
  });

  // [다음] — 필수 동의 검증
  $('#btnStep004Next').off('click.next').on('click.next', function() {
    const $required = $section.find('.consent-chk[data-consent="unique_id"], .consent-chk[data-consent="sensitive"], .consent-chk[data-consent="personal"]');
    const allRequired = $required.filter(':checked').length === $required.length;

    if (!allRequired) {
      Modal.alert('필수 동의 항목에 모두 동의하셔야 합니다.', null, '알림');
      return;
    }

    // consents 저장
    appState.consents = {};
    $section.find('.consent-chk').each(function() {
      appState.consents[$(this).data('consent')] = this.checked;
    });
    appState.consents.agreed_at = new Date().toISOString();
    /* TODO: Supabase INSERT — consents */

    goToStep('005');
  });
}
