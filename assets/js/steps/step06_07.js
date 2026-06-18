'use strict';

function initStep006() {
  const $step = $('#step-006');

  // 탭 초기화
  initTabs('#tab-006');

  // 아코디언 초기화
  initAccordion('#tab006-1');

  // 출생 드롭다운 초기화 (중복 방지)
  if ($('#birthYear option').length <= 1) {
    _populateBirthDropdowns();
  }

  // 이메일 도메인 선택 → 도메인 입력란 자동 채우기
  $step.off('change.emailDomain').on('change.emailDomain', '#emailDomainSelect', function() {
    const val = $(this).val();
    if (val) {
      $('#emailDomain').val(val).prop('readonly', true);
    } else {
      $('#emailDomain').val('').prop('readonly', false);
    }
  });

  // 도움말 토글
  $('#btnHouseholdHelp').off('click.help').on('click.help', function() {
    $('#householdHelp').slideToggle(200, function() {
      const open = $('#householdHelp').is(':visible');
      $('#btnHouseholdHelp').text(open ? '도움말 ▼' : '도움말 ▲');
    });
  });

  // 가구원 추가
  $('#btnAddMember').off('click.add').on('click.add', function() {
    _addHouseholdMemberRow();
  });

  // 가구원 삭제 (이벤트 위임)
  $('#householdList').off('click.del').on('click.del', '.btn-del-member', function() {
    $(this).closest('.member-table').remove();
  });

  // 주소 검색 (신청인)
  $('#btnAddrSearch').off('click.addr').on('click.addr', function() {
    Modal.alert('주소 검색은 실제 환경에서 daum 우편번호 서비스를 연동합니다.', null, '주소 검색');
  });

  // 주소 검색 (가구원, 이벤트 위임)
  $('#householdList').off('click.maddr').on('click.maddr', '.member-addr-search', function() {
    Modal.alert('주소 검색은 실제 환경에서 daum 우편번호 서비스를 연동합니다.', null, '주소 검색');
  });

  // 주민번호 확인 (신청인)
  $('#btnVerifyRrn').off('click.rrn').on('click.rrn', function() {
    const rrn1 = $('#applicantRrn1').val();
    const rrn2 = $('#applicantRrn2').val();
    if (rrn1.length !== 6 || rrn2.length !== 7) {
      Modal.alert('주민등록번호를 올바르게 입력해 주세요.', null, '알림');
      return;
    }
    Modal.alert('확인되었습니다.', null, '확인');
  });

  // 주민번호 확인 (가구원, 이벤트 위임)
  $('#householdList').off('click.mrrn').on('click.mrrn', '.member-rrn-verify', function() {
    const $row = $(this).closest('tr');
    const r1 = $row.find('.member-rrn1').val();
    const r2 = $row.find('.member-rrn2').val();
    if (r1.length !== 6 || r2.length !== 7) {
      Modal.alert('주민등록번호를 올바르게 입력해 주세요.', null, '알림');
      return;
    }
    Modal.alert('확인되었습니다.', null, '확인');
  });

  // 서비스 내용 확인
  $('#btnServiceConfirm').off('click.svc').on('click.svc', function() {
    const cnt = $step.find('.svc-select-chk:checked').length;
    if (cnt === 0) {
      Modal.alert('대상 서비스를 1개 이상 선택해 주세요.', null, '알림');
      return;
    }
    Modal.alert('선택하신 서비스 내용을 확인했습니다.', null, '확인');
  });

  // [이전]
  $('#btnStep006Prev').off('click.prev').on('click.prev', function() {
    updateStepProgress(0);
    goToStep('005');
  });

  // [임시 저장]
  $('#btnStep006Save').off('click.save').on('click.save', function() {
    _saveStep006State();
    Modal.alert('임시 저장되었습니다.', null, '임시 저장');
  });

  // [다음]
  $('#btnStep006Next').off('click.next').on('click.next', function() {
    const name = $('#applicantName').val().trim();
    if (!name) {
      Modal.alert('신청인 성명을 입력해 주세요.', null, '알림');
      return;
    }

    Modal.confirm('다음 화면으로 이동하시겠습니까?', function() {
      Modal.close();
      _saveStep006State();
      Loading.show(1200, function() {
        updateStepProgress(2);
        goToStep('008');
      });
    }, null, '확인');
  });
}

function _populateBirthDropdowns() {
  const $year = $('#birthYear');
  const cur = new Date().getFullYear();
  for (let y = cur - 1; y >= cur - 100; y--) {
    $year.append($('<option>').val(y).text(y));
  }
  const $month = $('#birthMonth');
  for (let m = 1; m <= 12; m++) {
    $month.append($('<option>').val(m).text(m));
  }
  const $day = $('#birthDay');
  for (let d = 1; d <= 31; d++) {
    $day.append($('<option>').val(d).text(d));
  }
}

function _addHouseholdMemberRow() {
  const idx = $('#householdList .member-table').length;
  const $tbl = $(`
    <table class="form-table member-table mt-8" data-member-idx="${idx}">
      <colgroup>
        <col style="width:110px"><col><col style="width:110px"><col>
      </colgroup>
      <thead>
        <tr class="member-row-header">
          <th colspan="4">
            <span>가구원 ${idx}</span>
            <button type="button" class="btn btn-danger btn-sm btn-del-member">삭제</button>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th><label class="lbl-required">대상</label></th>
          <td>
            <select class="form-select w-120 member-target">
              <option value="">선택</option>
              <option value="child">자녀</option>
              <option value="parent">부모</option>
              <option value="spouse">배우자</option>
              <option value="sibling">형제/자매</option>
              <option value="etc">기타</option>
            </select>
          </td>
          <th><label>성명</label></th>
          <td>
            <input type="text" class="form-input w-120 member-name-input" placeholder="성명 입력">
            <span class="member-relation-wrap">
              <label class="field-note ml-16">신청인과의 관계</label>
              <select class="form-select w-130 member-relation ml-6">
                <option value="">선택</option>
                <option value="child">자녀</option>
                <option value="parent">부모</option>
                <option value="spouse">배우자</option>
                <option value="sibling">형제/자매</option>
                <option value="etc">기타</option>
              </select>
            </span>
          </td>
        </tr>
        <tr>
          <th><label class="lbl-required">주민번호</label></th>
          <td colspan="3">
            <input type="text" class="form-input w-90 member-rrn1" placeholder="앞 6자리" maxlength="6">
            <span class="inp-dash">-</span>
            <input type="password" class="form-input w-90 member-rrn2" placeholder="뒤 7자리" maxlength="7">
            <button type="button" class="btn btn-outline btn-sm member-rrn-verify">확인</button>
            <label class="chk-label ml-16">
              <input type="checkbox" class="member-child-check"> 신청인 자녀수소
            </label>
            <label class="chk-label ml-10">
              <input type="checkbox" class="member-addr-same"> 신청인과 주소 동일
            </label>
          </td>
        </tr>
        <tr>
          <th><label>출생국</label></th>
          <td>
            <select class="form-select member-nation-birth">
              <option value="">선택</option>
              <option value="KR" selected>대한민국</option>
              <option value="ETC">기타</option>
            </select>
          </td>
          <th><label>국적</label></th>
          <td>
            <select class="form-select member-nation">
              <option value="">선택</option>
              <option value="KR" selected>대한민국</option>
              <option value="ETC">기타</option>
            </select>
          </td>
        </tr>
        <tr>
          <th><label class="lbl-required">주소</label></th>
          <td colspan="3">
            <div class="addr-row">
              <input type="text" class="form-input w-100 member-zipcode" placeholder="우편번호" readonly>
              <button type="button" class="btn btn-outline btn-sm member-addr-search">주소 검색</button>
            </div>
            <div class="addr-row mt-4">
              <input type="text" class="form-input w-full member-addr1" placeholder="시군구 주소" readonly>
              <span class="field-note ml-10 member-addr-detail">---</span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  `);
  $('#householdList').append($tbl);
}

function _saveStep006State() {
  appState.applicant = {
    name: $('#applicantName').val().trim(),
    rrn1: $('#applicantRrn1').val(),
    birthYear: $('#birthYear').val(),
    birthMonth: $('#birthMonth').val(),
    birthDay: $('#birthDay').val(),
    gender: $('#applicantGender').val(),
    nationBirth: $('#applicantNationBirth').val(),
    nation: $('#applicantNation').val(),
    phoneType: $('#phoneType').val(),
    phone: $('#phoneNumber').val(),
    emailId: $('#emailId').val(),
    emailDomain: $('#emailDomain').val(),
    zipcode: $('#applicantZipcode').val(),
    addr1: $('#applicantAddr1').val(),
    addr2: $('#applicantAddr2').val()
  };

  appState.householdMembers = [];
  $('#householdList .member-table').each(function(i) {
    const $t = $(this);
    const nameInput = $t.find('.member-name-input');
    appState.householdMembers.push({
      idx: i,
      target: $t.find('.member-target').val(),
      name: nameInput.length ? nameInput.val() : appState.applicantName,
      relation: $t.find('.member-relation').val(),
      rrn1: $t.find('.member-rrn1').val(),
      nation: $t.find('.member-nation').val()
    });
  });

  appState.selectedServices = [];
  $('#step-006 .svc-select-chk:checked').each(function() {
    appState.selectedServices.push($(this).val());
  });

  /* TODO: Supabase INSERT — applicants, household_members */
}
