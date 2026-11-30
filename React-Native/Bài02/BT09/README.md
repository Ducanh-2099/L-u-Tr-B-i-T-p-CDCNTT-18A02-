# BÀI TẬP 09 – FLASHCARDAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** FlashCardApp
- **Tên ứng dụng:** FlashCardApp
- **Công nghệ sử dụng:** React Native, Expo
- **Ngôn ngữ:** JavaScript
- **Kiến thức áp dụng:** Animated API, React Hooks, Component

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/flashcardapp

## 3. Các chức năng chính

- Hiển thị màn hình chọn bộ từ vựng.
- Hiển thị Flashcard tiếng Anh và nghĩa tiếng Việt.
- Sử dụng Animated API tạo hiệu ứng lật thẻ.
- Có nút Tiếp theo và Quay lại.
- Hiển thị thanh tiến độ học tập.
- Có chức năng Đã nhớ và Cần ôn tập.
- Hiển thị kết quả khi hoàn thành bộ từ.
- Hỗ trợ học lại từ đầu.

## 4. Các Component đã xây dựng

| Component | Chức năng |
|---|---|
| Header | Tiêu đề ứng dụng |
| DeckCard | Chọn bộ từ vựng |
| Flashcard | Hiển thị và lật thẻ |
| ProgressBar | Hiển thị tiến độ |
| StudyControls | Điều khiển học tập |
| ResultSummary | Tổng kết kết quả |

## 5. Các dòng code quan trọng

**Flashcard.js**
- Sử dụng `Animated.Value()` để tạo giá trị hoạt ảnh.
- Sử dụng `Animated.timing()` để tạo hiệu ứng lật.
- Sử dụng `interpolate()` để thay đổi góc xoay thẻ.

**App.js**
- Sử dụng `useState` quản lý trạng thái ứng dụng.
- Quản lý bộ từ vựng, tiến độ và kết quả học tập.
- Kết nối các Component thành ứng dụng hoàn chỉnh.

## 6. Hình ảnh giao diện

### 6.1. Màn hình chọn bộ từ vựng

<img width="326" height="646" alt="image" src="https://github.com/user-attachments/assets/06a4d6ad-07c4-4cfa-9c2d-6251e293da77" />

### 6.2. Màn hình Flashcard

<img width="334" height="658" alt="image" src="https://github.com/user-attachments/assets/ce0c62fd-cec3-4db0-b408-f116b0a4044f" />

### 6.3. Thanh tiến độ và điều khiển

<img width="302" height="107" alt="image" src="https://github.com/user-attachments/assets/e05215a4-8ee4-4b34-a645-5d0a602c85a3" />

### 6.4. Màn hình kết quả

<img width="331" height="650" alt="image" src="https://github.com/user-attachments/assets/2fcb3333-67d2-4026-b975-fb01ecbc5495" />

## 7. Kết luận

Qua bài tập, em đã vận dụng Animated API trong React Native để xây dựng ứng dụng học từ vựng FlashCardApp. Đồng thời, em hiểu cách chia nhỏ giao diện thành các Component, quản lý trạng thái bằng useState và tạo hiệu ứng chuyển động bằng Animated API.
