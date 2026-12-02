
# BÀI TẬP – GhiNhoNhanh

## 1. Thông tin bài tập

- **Tên ứng dụng:** GhiNhoNhanh
- **Công nghệ sử dụng:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/ghinhonhanh

## 3. Giới thiệu ứng dụng

GhiNhoNhanh là ứng dụng ghi nhớ nhanh, cho phép người dùng nhập và lưu nội dung cần ghi nhớ.

Ứng dụng sử dụng `useState` để quản lý dữ liệu và xử lý các thao tác nhập, lưu và xóa nội dung.

## 4. Chức năng chính

- Nhập nội dung cần ghi nhớ.
- Lưu và hiển thị nội dung đã nhập.
- Tự động loại bỏ khoảng trắng ở đầu và cuối.
- Hiển thị thông báo khi nội dung rỗng.
- Không ghi đè kết quả cũ khi dữ liệu không hợp lệ.
- Xóa nội dung nhập và kết quả đã lưu.

## 5. Kiến thức sử dụng

- React Native cơ bản.
- `useState` để quản lý trạng thái.
- `TextInput` để nhập dữ liệu.
- `Button` để xử lý sự kiện.
- `Alert` để hiển thị thông báo.
- `trim()` để loại bỏ khoảng trắng.
- `StyleSheet` để thiết kế giao diện.

## 6. Kiểm thử ứng dụng

Ứng dụng được kiểm thử với 4 trường hợp:

1. Nhập nội dung và nhấn Lưu.

<img width="331" height="650" alt="image" src="https://github.com/user-attachments/assets/f61beedf-12e3-4654-90fa-eb800f148032" />

3. Nhập nội dung có khoảng trắng.

<img width="215" height="469" alt="image" src="https://github.com/user-attachments/assets/a8d4e217-f99f-459f-aa3a-27cd810ac06f" />

5. Nhấn Lưu khi nội dung rỗng.

<img width="210" height="462" alt="image" src="https://github.com/user-attachments/assets/efbf841c-2dcf-4cc6-9ccc-dda25dca4e9c" />

7. Nhấn Xóa để đưa ứng dụng về trạng thái ban đầu.

<img width="331" height="659" alt="image" src="https://github.com/user-attachments/assets/4e2d179d-3923-4f5c-ad88-1e2c581a0647" />

<img width="335" height="656" alt="image" src="https://github.com/user-attachments/assets/6e4f6506-95c2-4f12-9723-b2f3cd11b36e" />
