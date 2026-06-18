'use strict';

function initStep001() {
  // 아코디언 초기화
  initAccordion('#step-001');

  // 서비스 카드 선택 토글
  $('#step-001').off('change.svc').on('change.svc', '.svc-chk', function() {
    $(this).closest('.svc-item').toggleClass('selected', this.checked);
  });

  // 진입 시 안내 팝업 자동 표시
  setTimeout(() => {
    Modal.open({
      title: '안내',
      body: `
        <p style="margin-bottom:12px;">
          서비스 별로 각 해당 서비스의 신청이므로 필요한 서비스를 우선 선택합니다.
        </p>
        <p style="margin-bottom:12px;">
          이 후 각 서비스 신청서 내용에 따라 신청하실 수 있도록 각각 입력합니다.
        </p>
        <p style="margin-bottom:12px;">
          안내 대상 서비스는 '자활급여지원, 장애인보조기기교부(---)'입니다.
        </p>
        <p>
          신청서를 작성하시는 ---이 아닌 해당 서비스의 수급 ---로 신청하십시오.
        </p>
        <p style="margin-top:12px;">
          <a href="#" class="text-primary" onclick="return false;">관련서비스보기</a>
        </p>
      `,
      buttons: [
        { label: '이전', cls: 'btn-secondary' },
        { label: '확인', cls: 'btn-primary' }
      ]
    });
  }, 300);

  // [화면 미리보기] — 생략 처리
  $('#btnPreview').off('click.prev').on('click.prev', function() {
    Modal.alert('화면 미리보기 기능은 준비 중입니다.');
  });

  // [저장 후 다음단계]
  $('#btnStart').off('click.start').on('click.start', function() {
    // 선택 서비스 수집
    appState.selectedServices = [];
    $('#step-001 .svc-chk:checked').each(function() {
      appState.selectedServices.push($(this).data('code'));
    });
    /* TODO: Supabase INSERT — applications (draft) */

    // 복지멤버십 동시신청 팝업 (002)
    showMembershipModal();
  });
}
