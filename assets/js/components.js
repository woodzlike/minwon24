'use strict';

/* ===== 모달 ===== */
const Modal = {
  _current: null,

  open(options) {
    const {
      title = '',
      body = '',
      buttons = [],
      closable = true,
      size = ''
    } = options;

    $('#modal-title').text(title);
    $('#modal-body').html(body);
    $('#modal-footer').empty();

    buttons.forEach(btn => {
      const $btn = $('<button>')
        .addClass('btn ' + (btn.cls || 'btn-secondary'))
        .text(btn.label)
        .on('click', () => {
          if (btn.onClick) btn.onClick();
          if (btn.close !== false) Modal.close();
        });
      $('#modal-footer').append($btn);
    });

    if (closable) {
      $('#modal-close').show().off('click').on('click', () => Modal.close());
    } else {
      $('#modal-close').hide();
    }

    if (size) $('#modal-box').addClass('modal-' + size);

    $('#modal-overlay').fadeIn(150);
    this._current = options;
  },

  close() {
    $('#modal-overlay').fadeOut(150, function() {
      $('#modal-box').removeClass('modal-lg modal-sm');
    });
    this._current = null;
  },

  // 확인형 팝업 (확인/취소)
  confirm(message, onConfirm, onCancel, title = '확인') {
    this.open({
      title,
      body: `<p style="text-align:center;padding:10px 0;">${message}</p>`,
      buttons: [
        { label: '취소', cls: 'btn-secondary', onClick: onCancel || null },
        { label: '확인', cls: 'btn-primary', onClick: onConfirm || null }
      ]
    });
  },

  // 알림형 팝업 (확인 버튼만)
  alert(message, onClose, title = '알림') {
    this.open({
      title,
      body: `<p style="text-align:center;padding:10px 0;">${message}</p>`,
      buttons: [
        { label: '확인', cls: 'btn-primary', onClick: onClose || null }
      ]
    });
  },

  // 라디오 선택형
  radioSelect(options) {
    const { title, items, onConfirm, onCancel, closable = true } = options;
    const radioHtml = items.map((item, i) => `
      <label class="rdo-label" style="display:block;padding:8px 0;border-bottom:1px solid #f0f0f0;">
        <input type="radio" name="_modal_radio" value="${item.value}" ${i === 0 ? 'checked' : ''}>
        <span>${item.label}</span>
        ${item.desc ? `<span class="text-muted text-sm" style="display:block;margin-left:22px;">${item.desc}</span>` : ''}
      </label>
    `).join('');

    this.open({
      title,
      body: `<div style="padding:4px 0;">${radioHtml}</div>`,
      closable,
      buttons: [
        { label: '취소', cls: 'btn-secondary', onClick: onCancel || null },
        {
          label: '확인', cls: 'btn-primary', close: false,
          onClick: () => {
            const val = $('input[name="_modal_radio"]:checked').val();
            Modal.close();
            if (onConfirm) onConfirm(val);
          }
        }
      ]
    });
  },

  // 약관 스크롤형
  terms(options) {
    const { title, content, onConfirm, onCancel } = options;
    const body = `
      <div class="consent-scroll" style="height:300px;border:1px solid #ddd;padding:12px;overflow-y:auto;font-size:13px;line-height:1.8;">
        ${content}
      </div>
    `;
    this.open({
      title,
      body,
      size: 'lg',
      buttons: [
        { label: '취소', cls: 'btn-secondary', onClick: onCancel || null },
        { label: '확인', cls: 'btn-primary', onClick: onConfirm || null }
      ]
    });
  }
};

/* ===== 로딩 ===== */
const Loading = {
  show(ms, callback) {
    $('#loading-overlay').fadeIn(150);
    if (ms) {
      setTimeout(() => {
        Loading.hide();
        if (callback) callback();
      }, ms);
    }
  },
  hide() {
    $('#loading-overlay').fadeOut(150);
  }
};

/* ===== 탭 초기화 ===== */
function initTabs(containerSelector) {
  const $container = $(containerSelector);
  $container.find('.tab-btn').off('click').on('click', function() {
    const target = $(this).data('tab');
    $container.find('.tab-btn').removeClass('active');
    $container.find('.tab-panel').removeClass('active');
    $(this).addClass('active');
    $container.find('#' + target).addClass('active');
  });
  // 첫 번째 탭 활성화
  $container.find('.tab-btn:first').addClass('active');
  $container.find('.tab-panel:first').addClass('active');
}

/* ===== 성명 자동 바인딩 ===== */
function initNameBinding() {
  $('#applicantName')
    .off('input.bind')
    .on('input.bind', function() {
      const name = $(this).val().trim() || '---';
      appState.applicantName = name;
      $('[data-bind="applicantName"]').text(name);
      $('[data-bind-val="applicantName"]').val(name);
    });
}

/* ===== 아코디언 초기화 ===== */
function initAccordion(containerSelector) {
  $(containerSelector).find('.accordion-header').off('click').on('click', function() {
    const $body = $(this).next('.accordion-body');
    $(this).toggleClass('open');
    $body.slideToggle(200);
  });
}

/* ===== 동의 박스 초기화 ===== */
function initConsentBox(containerSelector) {
  $(containerSelector).find('.consent-header').off('click').on('click', function() {
    const $body = $(this).next('.consent-body');
    $body.slideToggle(200);
  });
}
