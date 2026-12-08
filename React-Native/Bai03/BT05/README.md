# BÀI TẬP 05 – DEVICESTATEAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** DeviceStateApp
- **Tên ứng dụng:** DeviceStateApp
- **Công cụ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/devicestateapp

## 3. Giới thiệu

DeviceStateApp là ứng dụng theo dõi trạng thái hoạt động
và kết nối mạng của thiết bị.

Các chức năng:
- Hiển thị trạng thái Foreground và Background.
- Kiểm tra trạng thái kết nối Internet.
- Hiển thị loại kết nối mạng.
- Màu xanh khi có mạng, màu đỏ khi mất mạng.
- Ghi nhận thời điểm chuyển Background và Foreground.
- Hiển thị 5 sự kiện gần nhất.
- Tự động cập nhật dữ liệu và hủy Listener.

## 4. Cấu trúc Components

- Header.js: Tiêu đề ứng dụng.
- NetworkStatus.js: Hiển thị trạng thái mạng.
- EventHistory.js: Hiển thị lịch sử hoạt động.
- App.js: Quản lý trạng thái ứng dụng và kết nối.

## 5. Code quan trọng

### Theo dõi trạng thái ứng dụng

    AppState.addEventListener('change', (nextStatus) => {
      setAppStatus(nextStatus);
    });

### Theo dõi kết nối mạng

    NetInfo.addEventListener((state) => {
      setConnected(state.isConnected);
      setNetworkType(state.type);
    });

### Giới hạn 5 sự kiện

    setEvents((old) => [event, ...old].slice(0, 5));

### Hủy Listener

    return () => {
      appSubscription.remove();
      unsubscribe();
    };

## 6. Hình ảnh kết quả

### Giao diện trạng thái ứng dụng

<img width="274" height="160" alt="image" src="https://github.com/user-attachments/assets/f63ed922-e1f9-4b57-ab50-dfbdcd70967e" />

### Giao diện mất kết nối

<img width="269" height="89" alt="image" src="https://github.com/user-attachments/assets/f3555000-3f9b-4579-b0c6-134f7ea5e9eb" />

### Lịch sử hoạt động

<img width="266" height="259" alt="image" src="https://github.com/user-attachments/assets/b5c576c6-1895-4c6a-b5fe-535cd1382034" />

