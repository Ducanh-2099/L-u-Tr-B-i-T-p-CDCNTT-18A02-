# BÀI TẬP 02 – CLIPBOARDAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** ClipboardApp
- **Tên ứng dụng:** ClipboardApp
- **Công cụ đã sử dụng:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/clipboardapp

## 3. Giới thiệu ứng dụng

ClipboardApp là ứng dụng quản lý nội dung văn bản bằng Clipboard API.

Các chức năng chính:

- Nhập nội dung văn bản.
- Sao chép nội dung vào Clipboard.
- Dán nội dung từ Clipboard.
- Xóa nội dung văn bản.
- Tự động ẩn bàn phím sau khi sao chép.
- Hiển thị số lượng ký tự.
- Kiểm tra nội dung trống.

## 4. Cấu trúc Components

- **App.js:** Quản lý trạng thái và xử lý các chức năng.
- **Header.js:** Hiển thị tiêu đề ứng dụng.
- **ActionButton.js:** Component nút bấm dùng chung.

## 5. Các thành phần và sự thay đổi giao diện

### 5.1. Header Component

Hiển thị tên ứng dụng và mô tả.

<img width="333" height="125" alt="image" src="https://github.com/user-attachments/assets/da0ae5f5-db91-4bb9-b4dc-50f2ec651e0f" />

### 5.2. ActionButton Component

Tạo ba nút Sao chép, Dán và Xóa bằng Props.

<img width="307" height="196" alt="image" src="https://github.com/user-attachments/assets/b0b85820-1b5a-450f-9c56-9aa58273a96d" />

### 5.3. App Component

- Quản lý nội dung bằng useState.
- Sử dụng Clipboard API để sao chép và dán.
- Hiển thị số lượng ký tự.
- Tự động ẩn bàn phím.
- Kiểm tra nội dung trống.

<img width="194" height="450" alt="image" src="https://github.com/user-attachments/assets/8be5c719-ce9f-4cd7-b6fa-6e1ebd1ac2d2" />



