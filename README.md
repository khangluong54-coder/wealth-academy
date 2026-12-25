# Wealth Academy V4.3.1 – Modular GitHub Edition

Upload toàn bộ nội dung thư mục này vào thư mục gốc repository (giữ nguyên css/, js/, data/). Settings → Pages → Deploy from a branch → main → / (root).

- index.html: giao diện và thứ tự nạp script
- css/: giao diện và infographic
- data/pages.js: 143 trang, giữ nguyên dữ liệu V4.3
- js/app.js: điều hướng, lật trang, lưu trữ, công cụ học tập
- js/infographics.js: hàm tương tác infographic
- js/compatibility.js: chế độ hiển thị và chẩn đoán
- js/startup.js: khởi tạo và ghi nhận lỗi

Dùng classic scripts để giữ tương thích với inline handlers và mở offline; không dùng fetch JSON hay bundler. Chỉ công bố nếu được phép. Kiểm tra thực tế trên Edge sau deploy.
