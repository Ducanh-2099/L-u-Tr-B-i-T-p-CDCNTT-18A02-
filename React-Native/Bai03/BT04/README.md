
# BÀI TẬP 04 – PROFILEAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** ProfileApp
- **Tên ứng dụng:** ProfileApp
- **Công cụ:** React Native, Expo
- **Ngôn ngữ:** JavaScript
- **Lưu trữ:** AsyncStorage

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/profileapp

## 3. Giới thiệu

ProfileApp là ứng dụng quản lý hồ sơ sinh viên.

Các chức năng:
- Nhập mã sinh viên, họ tên, lớp, email và sở thích.
- Kiểm tra dữ liệu bắt buộc trước khi lưu.
- Lưu hồ sơ bằng AsyncStorage.
- Tự động đọc hồ sơ khi mở ứng dụng.
- Cập nhật thông tin sinh viên.
- Xóa hồ sơ và xác nhận trước khi xóa.

## 4. Cấu trúc Components

- Header.js: Hiển thị tiêu đề ứng dụng.
- ProfileForm.js: Form nhập và cập nhật thông tin.
- ProfileCard.js: Hiển thị hồ sơ sinh viên.
- App.js: Quản lý dữ liệu và chức năng lưu trữ.

## 5. Code quan trọng

### Lưu dữ liệu

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cleanProfile)
    );

### Đọc dữ liệu

    const data = await AsyncStorage.getItem(STORAGE_KEY);

### Xóa dữ liệu

    await AsyncStorage.removeItem(STORAGE_KEY);

### Cập nhật dữ liệu

    setProfile(savedProfile);
    setEditing(true);

### Kiểm tra dữ liệu bắt buộc

    if (Object.values(cleanProfile).some(value => !value)) {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin!');
      return;
    }

## 6. Hình ảnh kết quả

### Giao diện nhập thông tin

<img width="322" height="659" alt="image" src="https://github.com/user-attachments/assets/dd1a54e0-cc0b-4c4b-9d84-cedf9a0f7160" />

### Giao diện hồ sơ sinh viên

<img width="304" height="281" alt="image" src="https://github.com/user-attachments/assets/5ca12e12-35f6-4d26-bade-9af07cd5b311" />

### Hộp thoại xác nhận xóa

<img width="466" height="158" alt="image" src="https://github.com/user-attachments/assets/228f20c4-a6a9-47c8-876f-be6172ba4c72" />

### Giao diện cập nhật hồ sơ

<img width="311" height="507" alt="image" src="https://github.com/user-attachments/assets/b48ea0da-cc1f-46a5-b99c-3702a34b72ad" />

