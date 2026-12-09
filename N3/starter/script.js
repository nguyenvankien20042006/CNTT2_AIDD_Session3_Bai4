// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Bản lưu báo cáo chung (Nam ghi trước khi giao việc) và báo cáo chạy lại sau khi agent làm, để chạy thử: node script.js
// Bản chạy lại được chép từ máy Windows nên mỗi dòng kết thúc bằng \r\n.
const savedSample = 'Báo cáo tuần đến 11/12/2026\nTổng số việc: 7\nĐã xong: 1\nQuá hạn: 4\nViệc trễ theo người:\n- Nam: 2\n- An: 1\n- Bình: 0\n- Hà: 0\n- Chưa giao: 1\nSắp đến hạn (thứ Bảy – thứ Hai):\n- Chuẩn bị demo · Bình · 14/12\n';
const currentSample = 'Báo cáo tuần đến 11/12/2026\r\nTổng số việc: 7\r\nĐã xong: 1\r\nQuá hạn: 4\r\nViệc trễ theo người:\r\n- Nam: 2\r\n- An: 1\r\n- Chưa giao: 1\r\nSắp đến hạn (thứ Bảy – thứ Hai):\r\n- Chuẩn bị demo · Bình · 14/12\r\n';
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N3. Hàm so với bản lưu =====
// compareReport(saved, current)
//   Đầu vào: saved - nội dung bản lưu; current - báo cáo vừa chạy (chuỗi nhiều dòng).
//   Đầu ra:  { same, firstDiff, missing, extra } theo quy tắc trong đề.
function normalizeLines(text) {
  const normalized = (text || '')
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');
  while (lines.length > 0 && lines[lines.length - 1] === '') {
    lines.pop();
  }
  return lines;
}

function countLines(lines) {
  const counts = new Map();
  for (const line of lines) {
    counts.set(line, (counts.get(line) || 0) + 1);
  }
  return counts;
}

function findUnmatched(sourceLines, targetCounts) {
  const remaining = new Map(targetCounts);
  const unmatched = [];
  for (const line of sourceLines) {
    const count = remaining.get(line) || 0;
    if (count > 0) {
      remaining.set(line, count - 1);
    } else {
      unmatched.push(line);
    }
  }
  return unmatched;
}

function compareReport(saved, current) {
  const savedLines = normalizeLines(saved);
  const currentLines = normalizeLines(current);

  const minLength = Math.min(savedLines.length, currentLines.length);
  let firstDiff = null;
  for (let i = 0; i < minLength; i++) {
    if (savedLines[i] !== currentLines[i]) {
      firstDiff = i + 1;
      break;
    }
  }
  if (firstDiff === null && savedLines.length !== currentLines.length) {
    firstDiff = minLength + 1;
  }

  const same = firstDiff === null;
  const missing = findUnmatched(savedLines, countLines(currentLines));
  const extra = findUnmatched(currentLines, countLines(savedLines));

  return { same, firstDiff, missing, extra };
}

module.exports = { savedSample, currentSample, compareReport };

if (require.main === module) {
  console.log(compareReport(savedSample, currentSample));
}
