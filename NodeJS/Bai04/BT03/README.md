 # BÀI TẬP 03 – MIDDLEWAREAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** Bt03
- **Tên ứng dụng:** MiddlewareApp
- **Công cụ:** Node.js, Express
- **Ngôn ngữ:** JavaScript

## 2. Chức năng ứng dụng

- Trang chủ `/`.
- Trang tin tức `/news`.
- Trang quản trị `/admin`.
- Trang thống kê `/stats`.
- Middleware ghi nhật ký truy cập.
- Middleware đếm số lượng yêu cầu.
- Kiểm soát truy cập trang quản trị bằng mã giả lập.
- Xử lý HTTP 200, 403 và 404.

## 3. Thực hiện trên máy cá nhân (Localhost)

### Bước 1: Khởi tạo dự án

```bash
npm init -y
npm install express
```

### Bước 2: Khởi chạy ứng dụng

```bash
npm start
```

### Bước 3: Kiểm tra các trang

Địa chỉ: `http://localhost:3000`

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ | `/` |
| Tin tức | `/news` |
| Quản trị | `/admin?code=123456` |
| Thống kê | `/stats` |
| Không tồn tại | `/abc` |

### Bước 4: Hình ảnh minh chứng

#### - Khởi chạy Server trên Terminal:

<img width="392" height="127" alt="image" src="https://github.com/user-attachments/assets/34a62bc8-a670-42d4-8c9f-2b381da977ce" />

#### - Kết quả trang chủ và trang tin tức:

<img width="324" height="94" alt="image" src="https://github.com/user-attachments/assets/e1157f4d-c2b8-4253-92ad-9670710241f1" />

<img width="388" height="102" alt="image" src="https://github.com/user-attachments/assets/f590318f-8a28-456d-aea8-0f42d9ff1e7a" />

#### - Kết quả kiểm tra quyền truy cập trang quản trị:

<img width="434" height="82" alt="image" src="https://github.com/user-attachments/assets/7b17f2d5-aaae-4152-9929-5d2623515020" />

<img width="460" height="114" alt="image" src="https://github.com/user-attachments/assets/6cc5f40c-8213-48b6-b9e7-16e00560b6c8" />

#### - Kết quả thống kê số lượng yêu cầu:

<img width="300" height="107" alt="image" src="https://github.com/user-attachments/assets/da24c3be-d39d-4466-bb1f-712c3520959b" />

## 4. Triển khai trên Free Host

**Nền tảng:** Render

Các bước thực hiện:

1. Đưa source code lên GitHub.
2. Đăng nhập Render bằng GitHub.
3. Chọn New → Web Service.
4. Chọn repository NodeJS.
5. Cấu hình Root Directory: `Bai04/Bt03`.
6. Build Command: `npm install`.
7. Start Command: `npm start`.
8. Thiết lập biến môi trường `ACCESS_CODE`.
9. Chọn Free và nhấn Deploy Web Service.

### Link ứng dụng đã triển khai

- **Render:** https://bai-03-e632.onrender.com
- **Trang thống kê:** https://bai-03-e632.onrender.com/stats

### Hình ảnh minh chứng

- Ảnh 7: Cấu hình triển khai trên Render.
- Ảnh 8: Kết quả Deploy thành công.
- Ảnh 9: Server Logs trên Render.
- Ảnh 10: Ứng dụng hoạt động trên hosting.

## 5. Kết luận

Hoàn thành ứng dụng MiddlewareApp bằng Node.js và Express. Vận dụng Middleware để ghi nhật ký, đếm số lượng yêu cầu, kiểm soát quyền truy cập và xử lý các trạng thái HTTP. Đồng thời triển khai ứng dụng trên hosting miễn phí Render.
