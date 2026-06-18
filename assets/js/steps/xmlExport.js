'use strict';

/* ===== XML 특수문자 이스케이프 ===== */
function _escapeXml(val) {
  if (val === null || val === undefined) return '';
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/* ===== 태그 헬퍼 ===== */
function _tag(name, value) {
  return `<${name}>${_escapeXml(value)}</${name}>`;
}

/* ===== appState → XML 문자열 변환 ===== */
function buildApplicationXml(state) {
  const a = state.applicant    || {};
  const c = state.consents     || {};
  const s = state.schoolInfo   || {};
  const ac = state.account     || {};
  const inc = state.incomeAssets || {};

  const L = []; // 출력 라인 배열
  const p = (indent, str) => L.push(' '.repeat(indent * 2) + str);

  p(0, '<?xml version="1.0" encoding="UTF-8"?>');
  p(0, '<application>');

  // meta
  p(1, '<meta>');
  p(2, _tag('receiptNumber', state.receiptNumber));
  p(2, _tag('submittedAt',   moment().format('YYYY-MM-DD HH:mm:ss')));
  p(2, _tag('serviceName',   '한부모가족지원'));
  p(1, '</meta>');

  // applicant
  p(1, '<applicant>');
  p(2, _tag('name',        a.name));
  p(2, _tag('rrn1',        a.rrn1));
  p(2, _tag('birthYear',   a.birthYear));
  p(2, _tag('birthMonth',  a.birthMonth));
  p(2, _tag('birthDay',    a.birthDay));
  p(2, _tag('gender',      a.gender));
  p(2, _tag('nationBirth', a.nationBirth));
  p(2, _tag('nation',      a.nation));
  p(2, _tag('phoneType',   a.phoneType));
  p(2, _tag('phone',       a.phone));
  p(2, _tag('emailId',     a.emailId));
  p(2, _tag('emailDomain', a.emailDomain));
  p(2, _tag('zipcode',     a.zipcode));
  p(2, _tag('addr1',       a.addr1));
  p(2, _tag('addr2',       a.addr2));
  p(1, '</applicant>');

  // householdMembers
  const members = Array.isArray(state.householdMembers) ? state.householdMembers : [];
  p(1, '<householdMembers>');
  members.forEach(function(m) {
    p(2, '<member idx="' + _escapeXml(m.idx) + '">');
    p(3, _tag('target',   m.target));
    p(3, _tag('name',     m.name));
    p(3, _tag('relation', m.relation));
    p(3, _tag('rrn1',     m.rrn1));
    p(3, _tag('nation',   m.nation));
    p(2, '</member>');
  });
  p(1, '</householdMembers>');

  // selectedServices
  const svcs = Array.isArray(state.selectedServices) ? state.selectedServices : [];
  p(1, '<selectedServices>');
  svcs.forEach(function(v) { p(2, _tag('service', v)); });
  p(1, '</selectedServices>');

  // consents
  p(1, '<consents>');
  p(2, _tag('unique_id',      c.unique_id));
  p(2, _tag('sensitive',      c.sensitive));
  p(2, _tag('personal',       c.personal));
  p(2, _tag('third_party',    c.third_party));
  p(2, _tag('infoProvide',    c.infoProvide));
  p(2, _tag('infoCheck',      c.infoCheck));
  p(2, _tag('financeInfo',    c.financeInfo));
  p(2, _tag('familyFinance',  c.familyFinance));
  p(2, _tag('membershipJoin', state.membershipJoin));
  p(2, _tag('agreedAt',       c.agreed_at));
  p(1, '</consents>');

  // schoolInfo
  p(1, '<schoolInfo>');
  p(2, _tag('level',  s.level));
  p(2, _tag('locale', s.locale));
  p(2, _tag('name',   s.name));
  p(2, _tag('grade',  s.grade));
  p(1, '</schoolInfo>');

  // account
  p(1, '<account>');
  p(2, _tag('service',    ac.service));
  p(2, _tag('holderName', ac.holderName));
  p(2, _tag('bankCode',   ac.bankCode));
  p(2, _tag('number',     ac.number));
  p(1, '</account>');

  // incomeAssets
  p(1, '<incomeAssets>');
  p(2, _tag('type',         inc.type));
  p(2, _tag('laborIncome1', inc.laborIncome1));
  p(2, _tag('laborIncome2', inc.laborIncome2));
  p(2, _tag('realEstate1',  inc.realEstate1));
  p(2, _tag('realEstate2',  inc.realEstate2));
  p(2, _tag('debt1',        inc.debt1));
  p(2, _tag('debt2',        inc.debt2));
  p(1, '</incomeAssets>');

  p(1, '<documents/>');
  p(0, '</application>');

  return L.join('\n');
}

/* ===== 브라우저 Blob 다운로드 + 서버 저장 ===== */
function _downloadXml(xmlStr, filename) {
  // 1) 브라우저 다운로드
  const blob = new Blob([xmlStr], { type: 'application/xml;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // 2) 서버 /output_xml 폴더에 저장 (헤더 한글 인코딩)
  fetch('/api/save-xml', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/xml',
      'x-filename': encodeURIComponent(filename)
    },
    body: xmlStr
  })
  .then(r => r.json())
  .then(data => {
    if (data.success) {
      console.log('[XML] 서버 저장 완료: output_xml/' + data.file);
    } else {
      console.warn('[XML] 서버 저장 실패:', data.error);
    }
  })
  .catch(e => {
    console.warn('[XML] 서버 미연결 — 브라우저 다운로드만 완료:', e.message);
  });
}

/* ===== 진입점: 제출 완료 후 호출 ===== */
function exportApplicationXml() {
  try {
    const state    = appState;
    const rrn1     = (state.applicant && state.applicant.rrn1) ? state.applicant.rrn1 : '000000';
    const dateStr  = moment().format('YYYYMMDD');
    const filename = `${rrn1}_${dateStr}_한부모가족지원.xml`;

    const xmlStr = buildApplicationXml(state);
    _downloadXml(xmlStr, filename);
  } catch (e) {
    console.error('[XML Export] 오류:', e);
  }
}
