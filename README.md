# Portfolio của Đỗ Đặng Minh Luân

Portfolio dùng Next.js App Router. Trang chính là một landing page cuộn liền, gồm dự án, giới thiệu, thư viện ảnh và CV. Nội dung mẫu nằm trong `web/src/mock/data.js`. Bản production là website tĩnh và không cần API, cơ sở dữ liệu hay biến môi trường. Dùng Node.js 24 để cài và chạy dự án.

```sh
cd web
npm ci
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000). Chạy `npm run lint` và `npm run build` trong thư mục `web` để kiểm tra mã và xuất website vào `web/out`. Dùng `npm run preview` để xem bản đã build.

Chọn Tiếng Việt (`/vi/`) hoặc English (`/en/`) bằng bộ chọn ngôn ngữ. URL giữ nguyên mục đang xem khi đổi ngôn ngữ. Trang quản trị demo ở `/vi/admin/` và `/en/admin/`; các thay đổi trong bản demo được lưu trong trình duyệt hiện tại.

Có thể phục vụ thư mục `web/out` trực tiếp bằng static hosting hoặc dùng cấu hình Docker hiện có:

```sh
docker compose -f docker-compose.prod.yml up --build web
```
