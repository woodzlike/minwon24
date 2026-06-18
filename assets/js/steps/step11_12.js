'use strict';

function initStep011() {
  // 탭 초기화
  initTabs('#tab-011');

  // 아코디언 초기화
  initAccordion('#tab011-1');

  // [이전]
  $('#btnStep011Prev').off('click.prev').on('click.prev', function() {
    updateStepProgress(2);
    goToStep('008');
  });

  // [임시 저장]
  $('#btnStep011Save').off('click.save').on('click.save', function() {
    _saveStep011State();
    Modal.alert('임시 저장되었습니다.', null, '임시 저장');
  });

  // [제출하기]
  $('#btnStep011Submit').off('click.submit').on('click.submit', function() {
    Modal.confirm(
      '신청서를 제출하시겠습니까?<br>제출 후에는 수정이 불가합니다.',
      function() {
        Modal.close();
        _saveStep011State();
        Loading.show(2000, function() {
          /* TODO: Supabase INSERT — applications, applicants, household_members,
             consents, accounts, school_info, income_assets, documents */
          _saveAllToLocalStorage();
          appState.receiptNumber = _generateReceiptNumber();
          exportApplicationXml();
          updateStepProgress(4);
          goToStep('complete');
        });
      },
      null,
      '확인'
    );
  });
}

function _saveStep011State() {
  appState.incomeAssets = {
    type: $('input[name="incomeType"]:checked').val() || '',
    laborIncome1: $('#laborIncome1').val(),
    laborIncome2: $('#laborIncome2').val(),
    realEstate1: $('#realEstate1').val(),
    realEstate2: $('#realEstate2').val(),
    debt1: $('#debt1').val(),
    debt2: $('#debt2').val()
  };
  appState.documents = [];
  /* TODO: 파일 첨부 목록 수집 */
}

function _saveAllToLocalStorage() {
  try {
    localStorage.setItem('minwon24_appState', JSON.stringify(appState));
  } catch (e) { /* 저장 실패 무시 */ }
}

function _generateReceiptNumber() {
  const now = moment().format('YYYYMMDDHHmmss');
  const rand = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return now + rand;
}
