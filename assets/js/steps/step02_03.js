'use strict';

/* 복지멤버십 동시신청 라디오 팝업 (001_2) */
function showMembershipModal() {
  Modal.open({
    title: '동시신청',
    body: `
      <div class="modal-section-title">복지멤버십 동시신청</div>
      <p style="font-size:13px;color:#555;margin-bottom:16px;">
        복지급여서비스(이하 신규 신청, 기능추소서, 직속)에 복지멤버십을 신청하시겠습니까?
      </p>
      <div style="display:flex;gap:24px;">
        <label class="rdo-label">
          <input type="radio" name="_membership" value="Y" checked> 신청
        </label>
        <label class="rdo-label">
          <input type="radio" name="_membership" value="N"> 미신청
        </label>
      </div>
    `,
    closable: true,
    buttons: [
      {
        label: '확인',
        cls: 'btn-primary',
        close: false,
        onClick: () => {
          const val = $('input[name="_membership"]:checked').val();
          Modal.close();
          if (val === 'Y') {
            showMembershipTerms();
          } else {
            appState.membershipJoin = 'N';
            goToStep('004');
          }
        }
      }
    ]
  });
}

/* 복지멤버십 약관 팝업 (001_3) */
function showMembershipTerms() {
  Modal.open({
    title: '동시신청',
    body: `
      <div class="modal-section-title">복지멤버십 동시신청</div>
      <div class="terms-confirm-badge">확인</div>
      <div class="consent-scroll" style="height:260px;margin-top:12px;">
        <p style="font-weight:700;margin-bottom:8px;">[복지멤버십 동의 안내]</p>
        <p style="margin-bottom:8px;">
          복지멤버십이란 복지로서비스 신청 후 및 이 후 입력된 정보를 활용하여 맞춤형 복지급여 안내 및 신청을 돕는 서비스입니다.
        </p>
        <p style="margin-bottom:8px;">
          복지멤버십 신청 시에는 (개인정보보호법에 따른) 아래 사항에 동의하게 됩니다. 자세한 안내 내용을 확인 후 신청하시기 바랍니다.
        </p>
        <p style="margin-bottom:8px;">
          복지멤버십은 이미 다른 경로를 통해 신청하신 경우 중복 신청이 될 수 있으므로, 중복 신청에 유의하시기 바랍니다.
        </p>
        <p style="margin-bottom:8px;">
          복지멤버십서비스 이용에 관한 사항은 복지로에 문의하시기 바랍니까?
        </p>
        <p style="color:#888;font-size:12px;">
          ---<br>---<br>---<br>---
        </p>
      </div>
    `,
    size: 'lg',
    closable: true,
    buttons: [
      {
        label: '취소',
        cls: 'btn-secondary',
        onClick: () => {
          appState.membershipJoin = 'N';
          goToStep('004');
        }
      },
      {
        label: '확인',
        cls: 'btn-primary',
        onClick: () => {
          appState.membershipJoin = 'Y';
          /* TODO: Supabase UPDATE — applications.membership_join */
          goToStep('004');
        }
      }
    ]
  });
}
