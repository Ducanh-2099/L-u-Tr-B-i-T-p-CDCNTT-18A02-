# BÀI TẬP 06 – OFFLINENOTEAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** OfflineNoteApp
- **Tên ứng dụng:** OfflineNoteApp
- **Công nghệ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

[Dán link Expo Snack của OfflineNoteApp tại đây](https://snack.expo.dev/)

## 3. Giới thiệu ứng dụng

OfflineNoteApp là ứng dụng quản lý ghi chú ngoại tuyến, cho phép người dùng thêm, sửa, xóa, tìm kiếm, phân loại và đánh dấu ghi chú quan trọng.

Ứng dụng sử dụng AsyncStorage để lưu dữ liệu, hỗ trợ khôi phục bản nháp và sử dụng Clipboard để sao chép, dán nội dung.

## 4. Các thành phần chính

| Component | Chức năng |
|---|---|
| App.js | Quản lý trạng thái và dữ liệu |
| Header.js | Hiển thị tiêu đề ứng dụng |
| NoteForm.js | Thêm và chỉnh sửa ghi chú |
| NoteItem.js | Hiển thị và xử lý thao tác ghi chú |

## 5. Các API sử dụng

- **AsyncStorage:** Lưu và khôi phục dữ liệu.
- **AppState:** Theo dõi trạng thái ứng dụng.
- **Clipboard:** Sao chép và dán nội dung.
- **Keyboard:** Điều khiển bàn phím.
- **PanResponder:** Xử lý thao tác vuốt.
- **Alert:** Hiển thị hộp thoại xác nhận xóa.

## 6. Hình ảnh giao diện ứng dụng

### 6.1. Màn hình chính

![Màn hình chính](images/home.png)

### 6.2. Thêm ghi chú

![Thêm ghi chú](images/add-note.png)

### 6.3. Chỉnh sửa ghi chú

![Chỉnh sửa ghi chú](images/edit-note.png)

### 6.4. Phân loại và tìm kiếm

![Tìm kiếm ghi chú](images/search.png)

### 6.5. Đánh dấu ghi chú quan trọng

![Ghi chú quan trọng](images/important.png)

### 6.6. Xác nhận xóa ghi chú

![Xóa ghi chú](images/delete.png)

## 7. Kết quả

- Quản lý ghi chú đầy đủ chức năng CRUD.
- Tìm kiếm và phân loại ghi chú.
- Lưu dữ liệu ngoại tuyến bằng AsyncStorage.
- Tự động lưu và khôi phục bản nháp.
- Hỗ trợ Clipboard và thao tác vuốt.
- Giao diện tối, đơn giản và dễ sử dụng.

## 8. Kết luận

Hoàn thành bài tập OfflineNoteApp, vận dụng các API của React Native để xây dựng ứng dụng ghi chú có khả năng lưu trữ dữ liệu ngoại tuyến và tương tác với người dùng.
