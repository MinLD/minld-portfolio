# Cấu trúc giao diện

- `src/app/(portfolio)` chứa các route công khai của Next.js App Router và layout portfolio.
- `src/app/admin` chứa dashboard và các route quản lý nội dung demo.
- `src/ui` chứa giao diện và tương tác dùng chung giữa các route.
- `src/mock/data.js` chứa dữ liệu mẫu ban đầu. `src/lib` quản lý phiên demo, tùy chọn và nội dung đã chỉnh sửa trong trình duyệt.
- `public` chứa ảnh, CV và các tài nguyên tĩnh. `npm run build` xuất toàn bộ site vào `out/`.
