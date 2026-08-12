# SUPERMONH Portfolio - Website cá nhân cao cấp

Chào mừng bạn đến với mã nguồn website portfolio cá nhân của **SUPERMONH**. Thư mục này chứa toàn bộ mã nguồn giao diện đã được tối ưu hóa, sửa lỗi font chữ tiếng Việt, và Việt hóa hoàn chỉnh để sẵn sàng đưa lên GitHub.

## 📂 Cấu trúc thư mục

- `index.html`: Trang portfolio chính (Giám đốc Sáng tạo & Nghệ sĩ Kỹ thuật số).
- `Untitled-1.html`: Trang portfolio phụ (Nghệ sĩ Guitar, Gia sư & Barista).
- `style.css`: File định dạng giao diện chung (sử dụng font chữ sang trọng **Cormorant Garamond** và **Montserrat** đã được sửa lỗi font tiếng Việt).
- `script.js`: Xử lý các hiệu ứng tương tác hạt bay (particles system), con trỏ chuột custom (custom cursor), và cuộn trang (scroll reveal).
- `logo.jpg`: Logo chính hiển thị trên website.
- `project_aetheris.jpg`, `project_ouroboros.jpg`, `project_phantasmagoria.jpg`: Ảnh minh họa các dự án chính.
- `home/`, `services/`, `gallery/`: Thư mục lưu trữ các hình ảnh tài nguyên của website.
- `watch_gallery.py`: Tập lệnh Python hỗ trợ tự động đồng bộ danh sách ảnh trong thư mục `gallery` vào mã nguồn trang `Untitled-1.html`.
- `README.md`: Hướng dẫn này.

---

## 🚀 Hướng dẫn tải lên GitHub và Kích hoạt GitHub Pages

Để tải trang web này lên mạng Internet miễn phí qua **GitHub Pages**, bạn làm theo các bước sau:

### Bước 1: Tạo Repository mới trên GitHub
1. Truy cập [github.com](https://github.com/) và đăng nhập tài khoản của bạn.
2. Nhấn nút **New** (hoặc biểu tượng dấu cộng `+` ở góc trên bên phải -> **New repository**).
3. Đặt tên cho Repository (Ví dụ: `supermonh-portfolio`).
4. Chọn chế độ **Public** (Bắt buộc phải chọn Public để sử dụng GitHub Pages miễn phí).
5. Nhấn **Create repository**.

### Bước 2: Tải các tệp lên GitHub
*Bạn có thể sử dụng giao diện web của GitHub để tải lên nhanh chóng:*
1. Trong trang repository vừa tạo, nhấn vào liên kết **"uploading an existing file"** ở phần thiết lập nhanh.
2. Kéo và thả **toàn bộ các tệp và thư mục** bên trong thư mục `supermonh-portfolio` này vào khung tải lên của GitHub (không kéo nguyên cả thư mục cha `supermonh-portfolio`, hãy kéo các thư mục con và các file đơn lẻ ở bên trong).
3. Chờ các tệp tải lên hoàn tất, sau đó nhấn **Commit changes** ở dưới cùng.

### Bước 3: Kích hoạt GitHub Pages (Đưa trang web lên Internet)
1. Trên giao diện Repository của bạn trên GitHub, nhấn vào mục **Settings** (biểu tượng bánh răng ở thanh menu ngang phía trên).
2. Ở thanh menu bên trái, tìm và chọn mục **Pages** (dưới phần *Code and automation*).
3. Tại phần **Build and deployment** -> **Branch**:
   - Chuyển từ `None` sang `main` (hoặc `master`).
   - Giữ nguyên thư mục gốc là `/ (root)`.
4. Nhấn **Save**.
5. Chờ khoảng 1-2 phút, tải lại trang Settings -> Pages. Bạn sẽ thấy một liên kết màu xanh dạng:
   `https://<username>.github.io/supermonh-portfolio/`
6. Nhấp vào liên kết đó để xem trang web của bạn hoạt động trực tiếp trực tuyến!

---

## 🛠️ Cách sử dụng script tự động đồng bộ ảnh (`watch_gallery.py`)

Nếu sau này bạn thêm hoặc bớt ảnh trong thư mục `gallery`, bạn không cần sửa code HTML bằng tay. Bạn chỉ cần chạy script python này để tự động cập nhật:

1. Đảm bảo máy tính đã cài đặt Python.
2. Mở terminal tại thư mục này và chạy lệnh:
   ```bash
   python watch_gallery.py
   ```
3. Mỗi khi bạn thả thêm ảnh mới dạng `.jpg` hoặc `.png` vào thư mục `gallery`, script sẽ tự động quét và cập nhật lại danh sách hình ảnh vào trang `Untitled-1.html` ngay lập tức.
