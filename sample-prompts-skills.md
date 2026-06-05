# 10 Prompt Mẫu Kích Hoạt Agent Skills

Dưới đây là 10 prompt mẫu chia theo từng nhóm kỹ năng mà bạn có thể gửi trực tiếp cho AI Agent để thực hiện việc tối ưu hóa và đánh giá mã nguồn trong dự án.

---

## I. Nhóm Tối Ưu Hóa React/Next.js (`vercel-react-best-practices`)

### 1. Tối ưu hiệu năng render (Render Performance)
> **Prompt:** *“Hãy rà soát lại trang Lập phiếu thu và tối ưu hóa hiệu năng render theo vercel-react-best-practices.”*
> * **Tác dụng:** AI sẽ quét component và áp dụng các kỹ thuật như memoization (`React.memo`, `useMemo`, `useCallback`) hoặc tối ưu hóa hook dependencies để giảm re-render thừa.

### 2. Tối ưu hóa kích thước file (Bundle Size Optimization)
> **Prompt:** *“Viết lại component bảng hiển thị danh sách bút toán cuối kỳ sao cho dung lượng bundle nhỏ nhất, sử dụng lazy loading.”*
> * **Tác dụng:** AI sẽ chuyển đổi các component nặng hoặc thư viện bên ngoài thành dạng dynamic import (`next/dynamic`), giúp giảm dung lượng load ban đầu của trang.

### 3. Xử lý tải dữ liệu chậm (Parallel Fetching)
> **Prompt:** *“Kiểm tra xem trang Dashboard Kế toán trưởng có bị lỗi waterfall khi tải dữ liệu không, áp dụng Promise.all để fetch song song.”*
> * **Tác dụng:** AI tìm kiếm các câu lệnh `await` tuần tự gây nghẽn cổ chai và gộp chúng lại để fetch dữ liệu đồng thời, rút ngắn thời gian load dữ liệu.

### 4. Tìm và sửa lỗi Re-render thừa (Re-render Audit)
> **Prompt:** *“Hãy tìm xem có component nào đang bị render lại thừa thãi (re-renders) trong trang Sổ quỹ tiền mặt và sửa lại.”*
> * **Tác dụng:** AI sẽ phân tích trạng thái (state) và props truyền vào component con để tối ưu luồng cập nhật dữ liệu.

### 5. Tối ưu tài nguyên bên thứ ba (Third-party Scripts)
> **Prompt:** *“Tối ưu hóa việc tải các script/icon của bên thứ ba trên trang đăng nhập để đẩy nhanh tốc độ hiển thị ban đầu.”*
> * **Tác dụng:** AI sẽ trì hoãn tải các thư viện không thiết yếu, nâng cao điểm số Lighthouse/Web Vitals của trang.

---

## II. Nhóm Đánh Giá UI/UX & Khả Năng Tiếp Cận (`web-design-guidelines`)

### 6. Đánh giá độ nhất quán thiết kế (Design Consistency)
> **Prompt:** *“Đánh giá toàn diện giao diện trang Phiếu chi xem có nhất quán về màu sắc, kích thước font chữ và khoảng cách (padding/margin) so với web-design-guidelines không.”*
> * **Tác dụng:** AI rà soát các thẻ CSS, so sánh với hệ thống token màu sắc và font chữ của dự án để chuẩn hóa giao diện trực quan.

### 7. Kiểm tra độ tương phản màu (Color Contrast Audit)
> **Prompt:** *“Hãy kiểm tra độ tương phản màu sắc của các nút bấm và chữ trên nền tối của trang đăng nhập để đảm bảo tiêu chuẩn WCAG.”*
> * **Tác dụng:** AI đo tỷ lệ tương phản giữa màu chữ và màu nền để đảm bảo người dùng có thị lực kém vẫn đọc được dễ dàng.

### 8. Chuẩn hóa cấu trúc ngữ nghĩa (Semantic HTML Check)
> **Prompt:** *“Rà soát lại cấu trúc thẻ HTML (Semantic HTML) của trang Dashboard Kế toán viên xem đã đúng thứ tự các thẻ header (h1, h2, h3) chưa.”*
> * **Tác dụng:** AI sắp xếp lại cấu trúc heading và các thẻ phân vùng (main, section, nav) giúp trình đọc màn hình (screen reader) hoạt động hiệu quả.

### 9. Kiểm tra hỗ trợ bàn phím (Keyboard Navigation & Accessibility)
> **Prompt:** *“Kiểm tra xem các trường nhập liệu (input fields) trong popup Phiếu thu đã có nhãn đầy đủ và hỗ trợ điều hướng bằng bàn phím (tabIndex) chưa.”*
> * **Tác dụng:** AI kiểm tra khả năng nhấn Tab để chuyển đổi qua lại giữa các trường nhập liệu một cách logic mà không cần dùng chuột.

### 10. Audit trải nghiệm người dùng tổng thể (UX Audit)
> **Prompt:** *“Hãy thực hiện một buổi audit UX trên popup Phiếu chi để tìm ra các điểm có thể cải thiện trải nghiệm người dùng.”*
> * **Tác dụng:** AI phân tích hành vi người dùng trên form, cách bố trí nút bấm hành động (Hủy, Lưu nháp, Duyệt) để sắp xếp vị trí khoa học nhất.
