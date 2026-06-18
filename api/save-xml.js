const fs = require('fs');
const path = require('path');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Vercel 서버리스 환경에서는 파일시스템이 휘발성이므로 저장 불가
  // 클라이언트 측 XML 다운로드 기능을 사용할 것
  if (process.env.VERCEL) {
    return res.status(200).json({
      success: false,
      message: 'Vercel 환경에서는 서버 저장이 지원되지 않습니다. 브라우저 다운로드를 이용해주세요.'
    });
  }

  try {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      const outputDir = path.join(process.cwd(), 'output_xml');
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `output_${timestamp}.xml`;
      const filepath = path.join(outputDir, filename);

      fs.writeFileSync(filepath, body, 'utf8');
      res.status(200).json({ success: true, filename });
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
