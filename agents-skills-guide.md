# Hướng Dẫn Sử Dụng Agent Skills

Tài liệu này hướng dẫn cách kích hoạt và áp dụng các Agent Skills đã được cấu hình trong dự án. Các kỹ năng này là các tập quy chuẩn giúp AI coding assistant (như Antigravity) lập trình, tối ưu hóa và đánh giá mã nguồn một cách chuẩn xác nhất.

Hiện tại, dự án đang lưu trữ hai kỹ năng cốt lõi tại thư mục `.agents/skills/`:
1. `vercel-react-best-practices` (Tối ưu hóa hiệu năng React/Next.js)
2. `web-design-guidelines` (Kiểm tra quy chuẩn UI/UX & Accessibility)

---

## 1. Kỹ năng: Tối ưu hóa React (`vercel-react-best-practices`)

### Mục tiêu
Áp dụng các quy tắc từ đội ngũ kỹ sư Vercel để cải thiện tốc độ tải trang, giảm dung lượng bundle size và tránh các lỗi re-render thừa của React/Next.js.

### Cách kích hoạt (Prompt mẫu)
Bạn có thể ra lệnh cho AI bằng tiếng Việt hoặc tiếng Anh. Ví dụ:
- **Tối ưu hóa re-render:** *"Hãy tối ưu hóa hiệu năng re-render của trang Bút toán cuối kỳ theo React Best Practices."*
- **Xử lý nghẽn dữ liệu (Waterfalls):** *"Kiểm tra xem trang Dashboard có bị lỗi nghẽn cổ chai khi fetch dữ liệu song song không."*
- **Tối ưu hóa dung lượng (Bundle Size):** *"Refactor component bảng biểu này để tối ưu kích thước bundle sử dụng dynamic import."*
- **Chỉ định trực tiếp:** *"Áp dụng kỹ năng `vercel-react-best-practices` để viết component Lập phiếu thu."*

---

## 2. Kỹ năng: Kiểm tra UI/UX (`web-design-guidelines`)

### Mục tiêu
Đánh giá độ thân thiện với người dùng (UX), độ nhất quán của thiết kế UI (phông chữ, màu sắc, khoảng cách), và khả năng tiếp cận (Accessibility - WCAG/A11y).

### Cách kích hoạt (Prompt mẫu)
- **Đánh giá thiết kế:** *"Hãy review UI trang Sổ quỹ tiền mặt và chỉ ra các điểm chưa nhất quán so với quy chuẩn thiết kế."*
- **Kiểm tra khả năng tiếp cận:** *"Kiểm tra độ tương phản màu sắc và khả năng accessibility của màn hình đăng nhập."*
- **Tối ưu hóa giao diện người dùng:** *"Audit lại trải nghiệm người dùng (UX) của popup Phiếu Thu xem đã tối ưu chưa."*
- **Chỉ định trực tiếp:** *"Sử dụng kỹ năng `web-design-guidelines` để đánh giá trang Dashboard Kế toán trưởng."*

---

## 3. Cách AI hoạt động dưới nền

Khi nhận được các câu lệnh từ bạn:
1. AI sẽ tự động phân tích ý định (intent) để tìm kiếm các kỹ năng tương ứng trong thư mục `.agents/skills/`.
2. AI đọc trực tiếp file `SKILL.md` của kỹ năng đó để lấy danh sách các quy tắc kỹ thuật chi tiết.
3. AI đối chiếu mã nguồn hiện tại của dự án với các quy tắc và thực hiện việc tạo mới/sửa đổi/refactor code chính xác theo tài liệu hướng dẫn.
