# Automation Testing - Trang Trung tâm Dữ liệu, Truyền thông và Thư viện (HCMUNRE)

Dự án kiểm thử tự động E2E sử dụng **Playwright (Node.js / JavaScript)** cho trang web:
`https://hcmunre.edu.vn/don-vi/trung-tam-du-lieu-truyen-thong-va-thu-vien/`

## Cấu trúc thư mục
- `playwright.config.js`: Cấu hình Playwright (Chrome, viewport 1366x768, báo cáo HTML + JSON, chụp ảnh bằng chứng).
- `tests/hcmunre.spec.js`: Bộ 10 kịch bản kiểm thử tự động (`TC_01` – `TC_10`) phân theo mức độ ưu tiên P1, P2, P3.
- `screenshots/`: Ảnh chụp màn hình bằng chứng sau khi chạy từng Test Case.
- `test-results/results.json`: Kết quả chạy chi tiết dạng JSON.
- `playwright-report/`: Báo cáo trực quan dạng HTML.

## Cách cài đặt & chạy lại
```bash
npm install
npm test
```
Xem báo cáo HTML chi tiết:
```bash
npm run report
```
Chạy có hiển thị trình duyệt (headed mode):
```bash
npm run test:headed
```
