# BÀI TẬP 03 – SCREENAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** ScreenApp
- **Tên ứng dụng:** ScreenApp
- **Công cụ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/screenapp

## 3. Giới thiệu

ScreenApp là ứng dụng hiển thị danh sách 6 sản phẩm
và tự động thay đổi bố cục theo kích thước màn hình.

Các chức năng:
- Hiển thị chiều rộng và chiều cao màn hình.
- Nhận biết chế độ ngang và dọc.
- Hiển thị 1, 2 hoặc 3 cột sản phẩm.
- Tự động cập nhật khi thay đổi kích thước cửa sổ.
- Sử dụng ProductCard để tái sử dụng Component.

## 4. Cấu trúc Components

- Header: Hiển thị tiêu đề ứng dụng.
- ScreenInfo: Hiển thị thông tin kích thước màn hình.
- ProductCard: Hiển thị thông tin từng sản phẩm.
- App: Quản lý giao diện và số cột sản phẩm.

## 5. Code quan trọng

Sử dụng useWindowDimensions:

    const { width, height } = useWindowDimensions();

Xác định số cột:

    const columns = width < 600 ? 1 : width < 900 ? 2 : 3;

Hiển thị danh sách:

    <FlatList
      key={columns}
      data={products}
      numColumns={columns}
      renderItem={({ item }) => (
        <ProductCard product={item} />
      )}
    />

## 6. Hình ảnh kết quả

### Giao diện màn hình hẹp

<img width="772" height="345" alt="image" src="https://github.com/user-attachments/assets/bbc78144-99bd-4e9b-8679-16441370ffea" />

### Giao diện màn hình trung bình

<img width="233" height="551" alt="image" src="https://github.com/user-attachments/assets/14723c2c-8226-4e15-82fb-911cdd83701e" />

### Giao diện màn hình rộng

<img width="1325" height="758" alt="image" src="https://github.com/user-attachments/assets/1db8c25d-cc93-4fc2-8100-d72699cf10be" />

