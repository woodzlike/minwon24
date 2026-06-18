'use strict';

function initStepComplete() {
  // 접수번호 및 신청일시 표시
  const receiptNum = appState.receiptNumber || _genReceiptNum();
  appState.receiptNumber = receiptNum;
  const now = moment().format('YYYY-MM-DD HH:mm');

  $('#receiptNumber').text(receiptNum);
  $('#receiptDate').text(now);

  // 신청인 성명 바인딩 갱신
  const name = (appState.applicant && appState.applicant.name) || appState.applicantName || '---';
  $('[data-bind="applicantName"]').text(name || '---');

  // [처음으로]
  $('#btnGoHome').off('click.home').on('click.home', function() {
    Modal.confirm(
      '처음 화면으로 이동하면 입력 내용이 초기화됩니다.<br>이동하시겠습니까?',
      function() {
        Modal.close();
        location.reload();
      },
      null,
      '확인'
    );
  });

  // [나의 신청 확인]
  $('#btnMyApp').off('click.myapp').on('click.myapp', function() {
    Modal.alert('복지로 홈페이지에서 나의 신청 현황을 확인하실 수 있습니다.', null, '안내');
  });
}

function _genReceiptNum() {
  const y = new Date().getFullYear();
  const r1 = String(Math.floor(Math.random() * 90000) + 10000);
  const r2 = String(Math.floor(Math.random() * 9000) + 1000);
  return `${y}-${r1}-${r2}`;
}
