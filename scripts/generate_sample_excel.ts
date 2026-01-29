import { writeFile, utils } from 'xlsx';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const data = [
  {
    "신고번호": "IMP-20240128-001",
    "MBL번호": "123456789", // The dummy MBL we tested with (although that was fake, using it anyway)
    "HBL번호": "HB123456789",
    "신고인명": "테스트 물류",
    "사업자번호": "123-45-67890",
    "품목명": "전자부품 (Test Item)",
    "HS코드": "8542310000",
    "수량": 1000,
    "중량": 500.5,
    "금액": 15000.00,
    "통화": "USD"
  },
  {
    "신고번호": "IMP-20240128-002",
    "MBL번호": "MAEU123456789",
    "HBL번호": "",
    "신고인명": "대한수입",
    "사업자번호": "222-33-44444",
    "품목명": "자동차 부품",
    "HS코드": "8708999000",
    "수량": 50,
    "중량": 2000,
    "금액": 50000.00,
    "통화": "EUR"
  },
  {
    "신고번호": "IMP-20240128-003",
    "MBL번호": "OOLU987654321",
    "HBL번호": "HBL-003-TEST",
    "신고인명": "글로벌 트레이드",
    "사업자번호": "999-88-77777",
    "품목명": "반도체 장비",
    "HS코드": "8479899090",
    "수량": 1,
    "중량": 150,
    "금액": 120000.00,
    "통화": "USD"
  }
];

const workbook = utils.book_new();
const worksheet = utils.json_to_sheet(data);

// Set column widths
worksheet['!cols'] = [
  { wch: 20 }, // 신고번호
  { wch: 15 }, // MBL
  { wch: 15 }, // HBL
  { wch: 15 }, // 신고인명
  { wch: 15 }, // 사업자번호
  { wch: 30 }, // 품목명
  { wch: 10 }, // HS코드
  { wch: 10 }, // 수량
  { wch: 10 }, // 중량
  { wch: 15 }, // 금액
  { wch: 8 },  // 통화
];

utils.book_append_sheet(workbook, worksheet, "통관데이터");

const outputPath = join('c:/Users/dbcdk/Desktop/New customs clearance', 'sample_customs_data.xlsx');
writeFile(workbook, outputPath);

console.log(`Sample Excel file created at: ${outputPath}`);
