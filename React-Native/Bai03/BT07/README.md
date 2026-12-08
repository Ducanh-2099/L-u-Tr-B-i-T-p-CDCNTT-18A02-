# BÀI TẬP 07 – GPSAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** GPSApp
- **Tên ứng dụng:** GPSApp
- **Công cụ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/gpsapp

## 3. Giới thiệu ứng dụng

GPSApp là ứng dụng theo dõi vị trí và hành trình di chuyển sử dụng GPS.

Ứng dụng hỗ trợ:
- Xin quyền truy cập vị trí thiết bị.
- Hiển thị vĩ độ, kinh độ và độ chính xác.
- Hiển thị thời gian ghi nhận vị trí.
- Bắt đầu và kết thúc hành trình.
- Theo dõi sự thay đổi vị trí khi ứng dụng hoạt động.
- Tính tổng quãng đường di chuyển.
- Lưu lịch sử hành trình bằng AsyncStorage.
- Sao chép thông tin hành trình.
- Xử lý trường hợp người dùng từ chối cấp quyền GPS.

## 4. Cấu trúc thư mục

```text
Bt07/
├── components/
│   ├── Header.js
│   ├── LocationCard.js
│   ├── TrackingControls.js
│   └── TripHistory.js
├── App.js
├── Theme.js
├── app.json
└── README.md
```

## 5. Các API sử dụng

| API | Chức năng |
|---|---|
| expo-location | Lấy và theo dõi GPS |
| AsyncStorage | Lưu lịch sử |
| AppState | Theo dõi trạng thái ứng dụng |
| expo-clipboard | Sao chép hành trình |
| Alert | Thông báo cho người dùng |

## 6. Các component

- **Header:** Hiển thị tiêu đề ứng dụng.
- **LocationCard:** Hiển thị thông tin GPS.
- **TrackingControls:** Điều khiển hành trình và hiển thị quãng đường.
- **TripHistory:** Hiển thị và sao chép lịch sử hành trình.

## 7. Một số dòng code quan trọng

### Xin quyền GPS

```javascript
const permission =
  await Location.requestForegroundPermissionsAsync();
```

### Theo dõi vị trí

```javascript
Location.watchPositionAsync(
  {
    accuracy: Location.Accuracy.High,
    timeInterval: 3000,
    distanceInterval: 3,
  },
  updateLocation
);
```

### Lưu lịch sử

```javascript
await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(updated)
);
```

### Sao chép hành trình

```javascript
await Clipboard.setStringAsync(content);
```

## 8. Hình ảnh giao diện

### Màn hình chính

<img width="334" height="656" alt="image" src="https://github.com/user-attachments/assets/994405fb-6862-4a04-8cc9-4b53dc705355" />

### Màn hình theo dõi hành trình

<img width="286" height="224" alt="image" src="https://github.com/user-attachments/assets/578daf43-eba1-45b0-ba5f-00bc383e7848" />

### Lịch sử hành trình

<img width="305" height="122" alt="image" src="https://github.com/user-attachments/assets/dba0b7d3-4630-44c4-be81-087eeace043f" />

