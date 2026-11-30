# BÀI TẬP 07 – BOOKINGAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** BookingApp
- **Tên ứng dụng:** BookingApp
- **Công nghệ sử dụng:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo
https://snack.expo.dev/@ducanh-cdcntt18a/-bookingapp

## 3. Giới thiệu ứng dụng

BookingApp là ứng dụng đặt lịch dịch vụ, giúp người dùng xem thông tin các dịch vụ, lựa chọn ngày và giờ phù hợp, nhập thông tin khách hàng và xác nhận lịch hẹn.

Ứng dụng hỗ trợ xem chi tiết dịch vụ và quản lý danh sách các lịch hẹn đã đặt.

## 4. Các thành phần và thay đổi giao diện

Ứng dụng được chia thành nhiều màn hình (Screens) và component riêng biệt để dễ quản lý, tái sử dụng và bảo trì code.

### 4.1. App.js – Quản lý ứng dụng

- Quản lý trạng thái chuyển đổi giữa các màn hình bằng `useState`.
- Lưu thông tin dịch vụ được chọn.
- Quản lý danh sách lịch hẹn đã đặt.
- Truyền dữ liệu và hàm xử lý đến các màn hình thông qua Props.

**Hình ảnh giao diện:** 

### 4.2. HomeScreen.js – Trang chủ

- Hiển thị tên ứng dụng BookingApp.
- Hiển thị banner giới thiệu có hình ảnh.
- Hiển thị danh sách các dịch vụ.
- Có nút xem lịch đã đặt.
- Hỗ trợ cuộn lên xuống bằng `ScrollView`.

**Hình ảnh giao diện:**

### 4.3. ServiceCard.js – Thẻ dịch vụ

Mỗi thẻ dịch vụ hiển thị:
- Tên dịch vụ.
- Hình ảnh dịch vụ.
- Thời gian thực hiện.
- Giá dịch vụ.
- Nút xem chi tiết.

**Hình ảnh giao diện:**

<img width="296" height="319" alt="image" src="https://github.com/user-attachments/assets/9f51d74c-2d8c-4822-9857-88475939760c" />

### 4.4. ServiceDetailScreen.js – Chi tiết dịch vụ

- Hiển thị hình ảnh dịch vụ.
- Hiển thị tên và giá dịch vụ.
- Hiển thị thời gian thực hiện.
- Hiển thị mô tả dịch vụ.
- Có nút đặt lịch ngay và quay lại.

**Hình ảnh giao diện:**

<img width="325" height="613" alt="image" src="https://github.com/user-attachments/assets/c23bdb7c-0d0d-45d2-ba98-454c7966b9f0" />

### 4.5. BookingScreen.js – Màn hình đặt lịch

Cho phép người dùng:
- Nhập họ tên khách hàng.
- Nhập số điện thoại.
- Chọn ngày đặt lịch.
- Chọn khung giờ.
- Xác nhận thông tin đặt lịch.

Sử dụng `useState` để quản lý dữ liệu nhập và lựa chọn của người dùng.

**Hình ảnh giao diện:**

<img width="326" height="654" alt="image" src="https://github.com/user-attachments/assets/e9d145c0-3192-4f00-b67f-b8d6ea2e3bbc" />

### 4.6. DateSelector.js – Chọn ngày

- Hiển thị danh sách các ngày có thể lựa chọn.
- Cho phép người dùng chọn ngày mong muốn.
- Làm nổi bật ngày đang được chọn.

**Hình ảnh giao diện:**

<img width="221" height="188" alt="image" src="https://github.com/user-attachments/assets/d53d3080-bd22-4a5d-ae49-8fca558c37c9" />


### 4.7. TimeSlot.js – Chọn giờ

- Hiển thị các khung giờ đặt lịch.
- Cho phép người dùng lựa chọn giờ phù hợp.
- Làm nổi bật khung giờ đang được chọn.

**Hình ảnh giao diện:**

<img width="295" height="139" alt="image" src="https://github.com/user-attachments/assets/b3d17553-203d-4636-bde8-ec7fd3d4ca68" />

### 4.8. BookingSummary.js – Thông tin lịch hẹn

Hiển thị thông tin chi tiết của một lịch hẹn:
- Tên dịch vụ.
- Tên khách hàng.
- Số điện thoại.
- Ngày và giờ đặt lịch.
- Giá dịch vụ.

Component được tái sử dụng ở màn hình xác nhận và màn hình lịch đã đặt.

**Hình ảnh giao diện:**

<img width="334" height="550" alt="image" src="https://github.com/user-attachments/assets/6633dd2a-0757-4bff-9e3e-9876e1f9007f" />

### 4.9. MyBookingsScreen.js – Lịch đã đặt

- Hiển thị danh sách các lịch hẹn đã xác nhận.
- Cho phép người dùng xem lại thông tin từng lịch hẹn.
- Hiển thị thông báo khi chưa có lịch đặt.
- Có nút quay lại trang chủ.

**Hình ảnh giao diện:**

<img width="330" height="512" alt="image" src="https://github.com/user-attachments/assets/4abf8dac-21ec-45fb-a76c-a95e21426400" />

## 5. Tổng kết

Sau khi hoàn thành, ứng dụng BookingApp có giao diện trực quan, dễ sử dụng và được chia thành nhiều màn hình và component riêng biệt.

**Các chức năng chính:**

- Hiển thị banner và danh sách dịch vụ.
- Xem thông tin chi tiết dịch vụ.
- Nhập thông tin khách hàng.
- Chọn ngày và giờ đặt lịch.
- Xác nhận lịch hẹn.
- Xem danh sách lịch đã đặt.
- Quay lại trang chủ và tiếp tục đặt lịch.

**Công cụ đã sử dụng:**

- React Native và Expo.
- JavaScript.
- Component và Props.
- `useState` để quản lý trạng thái.
- `ScrollView` để cuộn nội dung.
- `TextInput` để nhập thông tin.
- `Pressable` để xử lý thao tác nhấn.
- Chia nhỏ giao diện thành các component có thể tái sử dụng.

**Lưu ý:** Dữ liệu lịch hẹn hiện được quản lý bằng `useState`, chưa lưu vào cơ sở dữ liệu nên sẽ mất khi tải lại ứng dụng.
