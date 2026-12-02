# BÀI TẬP 01 – ALLERTAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** AllertApp
- **Tên ứng dụng:** AllertApp
- **Công cụ đã sử dụng:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/allertapp

## 3. Giới thiệu ứng dụng

AllertApp là ứng dụng sử dụng Alert API trong React Native để xử lý các thông báo và hộp thoại xác nhận.

Các chức năng chính:

- Lưu thông tin và hiển thị thông báo thành công.
- Xóa dữ liệu với hai lựa chọn Đồng ý và Hủy bỏ.
- Xác nhận thoát ứng dụng.
- Hiển thị kết quả lựa chọn trên giao diện.

## 4. Cấu trúc Components

- **App.js:** Component chính, quản lý trạng thái và xử lý các chức năng.
- **Header.js:** Hiển thị tiêu đề ứng dụng.
- **ActionButton.js:** Component nút bấm dùng chung.

## 5. Các thành phần và sự thay đổi giao diện

### 5.1. Header Component

- Hiển thị tiêu đề ALERT APP.
- Hiển thị mô tả ứng dụng.

<img width="338" height="219" alt="image" src="https://github.com/user-attachments/assets/cca64d75-460c-4c98-92ce-afac11d0c468" />

### 5.2. ActionButton Component

- Tạo nút Lưu thông tin.
- Tạo nút Xóa dữ liệu.
- Tạo nút Thoát.
- Có thể thay đổi nội dung và màu sắc thông qua Props.

<img width="446" height="145" alt="image" src="https://github.com/user-attachments/assets/9818473c-735f-40ac-97ba-84dbb616f608" />

<img width="457" height="157" alt="image" src="https://github.com/user-attachments/assets/e94bad8e-ce0b-4b0b-8fff-f62736b21c21" />

<img width="461" height="149" alt="image" src="https://github.com/user-attachments/assets/e6754ece-9d72-4a8c-bbd6-337985926b91" />

### 5.3. App Component

- Quản lý trạng thái bằng useState.
- Sử dụng Alert.alert() để tạo hộp thoại.
- Cập nhật kết quả khi người dùng lựa chọn.

<img width="340" height="119" alt="image" src="https://github.com/user-attachments/assets/9953d09b-1e4a-4ec5-bf7a-2e7950307bb7" />

<img width="330" height="117" alt="image" src="https://github.com/user-attachments/assets/bfee4c7a-17f4-4744-9f05-dada3328adb3" />

<img width="331" height="122" alt="image" src="https://github.com/user-attachments/assets/df30c4ab-a831-4bd9-a466-b0c343058e80" />
