'use strict';

const express = require('express');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = 8888;
const OUTPUT_DIR = path.join(__dirname, 'output_xml');

// 정적 파일 서빙 (index.html, assets/)
app.use(express.static(__dirname));

// XML body 파싱
app.use(express.text({ type: 'application/xml', limit: '10mb' }));

// POST /api/save-xml — output_xml/ 에 파일 저장
app.post('/api/save-xml', (req, res) => {
  try {
    const rawName  = req.headers['x-filename'] || 'output.xml';
    const filename = decodeURIComponent(rawName);

    // 파일명 경로 탐색 방지
    const safeName = path.basename(filename);

    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    const filepath = path.join(OUTPUT_DIR, safeName);
    fs.writeFileSync(filepath, req.body, 'utf8');

    console.log(`[XML] 저장 완료: output_xml/${safeName}`);
    res.json({ success: true, file: safeName });
  } catch (e) {
    console.error('[XML] 저장 실패:', e.message);
    res.status(500).json({ success: false, error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`서버 실행 중: http://localhost:${PORT}`);
  console.log(`XML 저장 경로: ${OUTPUT_DIR}`);
});
