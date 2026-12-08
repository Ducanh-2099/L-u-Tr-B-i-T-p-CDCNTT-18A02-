
# BÀI TẬP 06 – OFFLINENOTEAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** OfflineNoteApp
- **Tên ứng dụng:** OfflineNoteApp
- **Công cụ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/offlinenoteapp

## 3. Giới thiệu ứng dụng

OfflineNoteApp là ứng dụng quản lý ghi chú ngoại tuyến, giúp người dùng dễ dàng thêm, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú.

Ứng dụng hỗ trợ đánh dấu ghi chú quan trọng, sao chép và dán nội dung bằng Clipboard. Dữ liệu được lưu trữ bằng AsyncStorage, giúp ghi chú và bản nháp được khôi phục khi mở lại ứng dụng.

## 4. Các chức năng chính

- Thêm, chỉnh sửa và xóa ghi chú.
- Tìm kiếm ghi chú theo tiêu đề và nội dung.
- Phân loại ghi chú theo danh mục.
- Đánh dấu và lọc ghi chú quan trọng.
- Sao chép và dán nội dung bằng Clipboard.
- Tự động lưu dữ liệu và khôi phục bản nháp.
- Vuốt trái để xóa, vuốt phải để đánh dấu quan trọng.

## 5. Các thành phần chính

| Component | Chức năng |
|---|---|
| App.js | Quản lý trạng thái và dữ liệu ứng dụng |
| Header.js | Hiển thị tiêu đề ứng dụng |
| NoteForm.js | Thêm và chỉnh sửa ghi chú |
| NoteItem.js | Hiển thị và xử lý thao tác ghi chú |
| theme.js | Quản lý màu sắc giao diện |

## 6. Các API và thư viện sử dụng

- **AsyncStorage:** Lưu và khôi phục dữ liệu ghi chú.
- **AppState:** Theo dõi trạng thái hoạt động của ứng dụng.
- **Clipboard:** Sao chép và dán nội dung.
- **Keyboard:** Điều khiển bàn phím.
- **PanResponder:** Xử lý thao tác vuốt trên ghi chú.
- **FlatList:** Hiển thị danh sách ghi chú có thể cuộn.
- **Modal:** Hiển thị hộp thoại xác nhận thao tác xóa.

## 7. Hình ảnh giao diện ứng dụng

### 7.1. Màn hình chính

<img width="332" height="475" alt="image" src="https://github.com/user-attachments/assets/0a3a005d-b4b5-4b44-b0b7-55cb7e4152d9" />

### 7.2. Thêm ghi chú

<img width="319" height="570" alt="image" src="https://github.com/user-attachments/assets/09f804ce-3c99-49cf-bce7-f8b9d1a63d32" />

### 7.3. Chỉnh sửa ghi chú

<img width="319" height="536" alt="image" src="https://github.com/user-attachments/assets/5a39cdf8-4c2e-4a60-83dd-243d70bead38" />
