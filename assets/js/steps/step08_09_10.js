'use strict';

function initStep008() {
  const $step = $('#step-008');

  // 탭 초기화
  initTabs('#tab-008');

  // 아코디언 초기화
  initAccordion('#tab008-1');

  // 현재 날짜 표시
  const now = moment().format('YYYY-MM-DD HH:mm');
  $('#consentDateA, #consentDateB, #consentDateC').text(now);

  // 본인동의하기 클릭 → 새창 팝업 (008_1)
  $step.off('click.consent').on('click.consent', '.btn-personal-consent', function() {
    const name = appState.applicantName || '성명';
    _openConsentWindow(name);
  });

  // 계좌 확인 버튼
  $('#btnVerifyAccount').off('click.acct').on('click.acct', function() {
    const bank = $('#bankCode').val();
    const num = $('#accountNumber').val().trim();
    if (!bank) {
      Modal.alert('금융기관을 선택해 주세요.', null, '알림');
      return;
    }
    if (!num) {
      Modal.alert('계좌번호를 입력해 주세요.', null, '알림');
      return;
    }
    Modal.alert('계좌 확인이 완료되었습니다.', null, '확인');
  });

  // 학교 조회 버튼
  $('#btnSchoolSearch').off('click.school').on('click.school', function() {
    const level = $('#schoolLevel').val();
    if (!level) {
      Modal.alert('학교구분을 선택해 주세요.', null, '알림');
      return;
    }
    Modal.alert('학교 조회는 실제 환경에서 학교 정보 API를 연동합니다.', null, '학교 조회');
  });

  // [이전]
  $('#btnStep008Prev').off('click.prev').on('click.prev', function() {
    updateStepProgress(1);
    goToStep('006');
  });

  // [임시 저장]
  $('#btnStep008Save').off('click.save').on('click.save', function() {
    _saveStep008State();
    Modal.alert('임시 저장되었습니다.', null, '임시 저장');
  });

  // [다음] — 필수 동의 검증 (008_2)
  $('#btnStep008Next').off('click.next').on('click.next', function() {
    const infoConsent = $('input[name="infoConsent0"]:checked').val();
    const financeConsent = $('input[name="financeConsent0"]:checked').val();

    if (infoConsent !== 'Y' || financeConsent !== 'Y') {
      Modal.alert('제공하여 수집 될 정보 동의여부(필수)를 선택해 주세요.', null, '알림');
      return;
    }

    _saveStep008State();
    Loading.show(800, function() {
      updateStepProgress(3);
      goToStep('011');
    });
  });
}

function _openConsentWindow(name) {
  const date = moment().format('YYYY-MM-DD HH:mm');
  const content = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>본인동의</title>
  <style>
    body { font-family: 'Malgun Gothic', sans-serif; padding: 24px; font-size: 14px; line-height: 1.7; }
    h2 { font-size: 18px; border-bottom: 2px solid #1b64b0; padding-bottom: 10px; margin-bottom: 16px; color: #1b64b0; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    th, td { border: 1px solid #d0d0d0; padding: 8px 12px; text-align: center; }
    th { background: #f0f4fa; font-weight: 600; }
    .notice { font-size: 13px; color: #555; background: #fffbe6; border: 1px solid #ffe58f; padding: 12px; margin-bottom: 16px; }
    .btn-close { background: #1b64b0; color: #fff; border: none; padding: 8px 28px; border-radius: 4px; font-size: 14px; cursor: pointer; }
  </style>
</head>
<body>
  <h2>가족정보제공(금융정보) 동의 및 서비스여부</h2>
  <div class="notice">
    * 이 창은 사회보장급여의 이용·제공 및 수급권자 발굴에 관한 법률 제42조에 따른 금융정보 제공 동의 확인 창입니다.
  </div>
  <table>
    <thead>
      <tr>
        <th>이름</th>
        <th>동의 일자</th>
        <th>동의 여부</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>${name}</td>
        <td>${date}</td>
        <td>동의</td>
      </tr>
    </tbody>
  </table>
  <p style="margin-bottom:20px;">
    본인은 위 내용에 대하여 동의합니다.<br>
    금융정보 제공에 동의하여 사회보장급여 신청을 진행합니다.
  </p>
  <div style="text-align:center;">
    <button class="btn-close" onclick="window.close()">확인</button>
  </div>
</body>
</html>`;

  const w = window.open('', 'consentWin', 'width=700,height=500,scrollbars=yes,resizable=yes');
  if (w) {
    w.document.write(content);
    w.document.close();
  } else {
    Modal.alert('팝업이 차단되었습니다. 팝업 허용 후 다시 시도해 주세요.', null, '알림');
  }
}

function _saveStep008State() {
  appState.consents = appState.consents || {};
  appState.consents.infoProvide = $('input[name="infoConsent0"]:checked').val() || 'N';
  appState.consents.infoCheck = $('input[name="infoCheck0"]:checked').val() || 'N';
  appState.consents.financeInfo = $('input[name="financeConsent0"]:checked').val() || 'N';
  appState.consents.familyFinance = $('input[name="familyFinance0"]:checked').val() || 'N';
  appState.consents.agreed_at = new Date().toISOString();

  appState.schoolInfo = {
    level: $('#schoolLevel').val(),
    locale: $('#schoolLocale').val(),
    name: $('#schoolName').val(),
    grade: $('#schoolGrade').val()
  };

  appState.account = {
    service: $('#accountService').val(),
    holderName: appState.applicantName,
    bankCode: $('#bankCode').val(),
    number: $('#accountNumber').val()
  };

  /* TODO: Supabase INSERT — consents, school_info, accounts */
}
