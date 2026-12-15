# Tổng quan
Dự án dựng lên để thực hiện việc kiểm thử hiệu năng với K6 của ứng dụng VibeTask - web là một công cụ quản lý công việc theo cá nhân, theo dự án có nhiều người tham gia

# Cấu trúc source k6
1. scenarios: mỗi file là một luồng nghiệp vụ
  các bước của từng luồng, như đăng nhập hay thanh toán. Luồng đổi thì chỉ sửa ở đây.

2. tests: file để chạy, ghép luồng với loại tải
  file để chạy, ghép luồng với mức tải. Cần để biết rõ chạy file nào cho loại test nào.

3. profiles: cấu hình tải: stages, số VU, thời gian
  mức tải, bao nhiêu người và bao lâu. Cần để một luồng chạy được nhiều mức tải.

4. lib: hàm dùng chung
  hàm dùng chung, như đăng nhập lấy token.

5. data: dữ liệu test
  
6. config: theo từng môi trường
  URL của từng môi trường. Cần để đổi từ staging sang UAT chỉ bằng một biến.
  
6. thresholds: xác định các ngưỡng đạt / trượt
  ngưỡng đạt hay trượt. Cần để mọi bài test dùng chung một tiêu chuẩn.
7. reports: báo cáo html theo dõi kết quả không đưa lên Git
  báo cáo sau mỗi lần chạy. Cần để xem lại và so sánh kết quả

8. .github/workflows/: chạy theo lịch hoặc bấm tay
10. README.md

# k6 performance tests
1. Sửa các chỗ có TODO trong config/index.js và lib/auth.js cho khớp API của dự án.
2. Thay tài khoản test trong data/users.json. Không đưa mật khẩu thật lên Git.
3. Chạy smoke trước: k6 run -e ENV=local tests/smoke.test.js
4. Smoke đạt thì chạy load: k6 run -e ENV=local tests/load.test.js

Xuất báo cáo HTML: K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=report.html k6 run -e ENV=local tests/load.test.js