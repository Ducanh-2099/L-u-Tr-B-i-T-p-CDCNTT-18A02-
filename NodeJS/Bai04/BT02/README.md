# BÀI TẬP 02 – PRODUCT API

## 1. Thông tin bài tập

- **Tên bài nộp:** Bt02
- **Tên ứng dụng:** Product API
- **Công nghệ:** Node.js, Express
- **Ngôn ngữ:** JavaScript

## 2. Chức năng

- Hiển thị danh sách 10 sản phẩm.
- Xem chi tiết sản phẩm theo ID.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá.
- Xử lý lỗi khi không tìm thấy sản phẩm hoặc đường dẫn không tồn tại.

## 3. Các bước thực hiện trên máy cá nhân

### Bước 1: Khởi tạo dự án

```bash
npm init -y
npm install express
```

### Bước 2: Chạy ứng dụng

```bash
npm start
```

### Bước 3: Kiểm tra kết quả trên localhost

Địa chỉ: `http://localhost:3000`

| Chức năng | Đường dẫn |
|---|---|
| Danh sách | `/products` |
| Chi tiết | `/products/1` |
| Tìm kiếm | `/search?name=iPhone` |
| Lọc giá | `/filter?maxPrice=10000000` |

### Bước 4: Hình ảnh minh chứng

#### - Ảnh 1: 

<img width="899" height="102" alt="image" src="https://github.com/user-attachments/assets/90748b63-2fb0-4190-b7ab-fcbfb59b27c4" />

#### - Ảnh 2:

<img width="1509" height="132" alt="image" src="https://github.com/user-attachments/assets/95dbd41b-7db8-4e46-ba49-31dfcee6def2" />

#### - Ảnh 4: Kết quả tìm kiếm sản phẩm.

<img width="629" height="102" alt="image" src="https://github.com/user-attachments/assets/3b5373bb-8ef0-4b52-a655-3e732081e249" />

#### - Ảnh 5: Kết quả lọc sản phẩm theo giá.

<img width="1466" height="116" alt="image" src="https://github.com/user-attachments/assets/8c77b3b6-f59c-4659-9464-d1424ea9b32b" />

#### - Ảnh 6: Kết quả xử lý sản phẩm không tồn tại.

<img width="352" height="93" alt="image" src="https://github.com/user-attachments/assets/91995456-e70e-4a46-9c04-20c6fbf81d64" />

## 4. Triển khai ứng dụng trên Free Host

**Nền tảng:** Render

Các bước thực hiện:

1. Đưa source code lên GitHub.
2. Đăng nhập Render bằng GitHub.
3. Chọn New → Web Service.
4. Kết nối repository NodeJS.
5. Cấu hình thư mục `Bai04/Bt02`.
6. Build Command: `npm install`.
7. Start Command: `npm start`.
8. Chọn Free và nhấn Deploy Web Service.

### Link ứng dụng đã triển khai

- **Render:** Dán đường link ứng dụng tại đây.
- **API sản phẩm:** Dán đường dẫn `/products` tại đây.

### Hình ảnh minh chứng

- Ảnh 7: Cấu hình triển khai trên Render.
- Ảnh 8: Render thông báo Deploy thành công.
- Ảnh 9: Kết quả ứng dụng chạy trên hosting.

## 5. Kết luận

Hoàn thành bài tập xây dựng Product API bằng Node.js và Express. Ứng dụng thực hiện được các chức năng quản lý, tìm kiếm, lọc sản phẩm và xử lý lỗi cơ bản. Đồng thời triển khai thành công ứng dụng trên nền tảng Render.
