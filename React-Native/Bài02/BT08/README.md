# BÀI TẬP 08 – TRAVELLINGAPP

## 1. Thông tin bài tập

- **Tên bài nộp:** TravellingApp
- **Tên ứng dụng:** TravellingApp
- **Công nghệ sử dụng:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

https://snack.expo.dev/@ducanh-cdcntt18a/travellingapp

## 3. Giới thiệu ứng dụng

TravellingApp là ứng dụng khám phá địa điểm du lịch, giúp người dùng xem thông tin các địa điểm, tìm hiểu danh mục du lịch và lưu lại những địa điểm yêu thích.

Ứng dụng hỗ trợ xem chi tiết địa điểm, quản lý danh sách yêu thích và xem thông tin cá nhân. Giao diện được chia thành nhiều màn hình và component riêng biệt nhằm giúp code dễ quản lý, tái sử dụng và bảo trì.

## 4. Các thành phần và thay đổi giao diện

Ứng dụng được chia thành các Component và Screens riêng biệt. Sử dụng `useState` để quản lý trạng thái và chuyển đổi giữa các màn hình.

### 4.1. App.js – Quản lý ứng dụng

- Quản lý trạng thái chuyển đổi giữa các màn hình bằng `useState`.
- Quản lý danh sách địa điểm yêu thích.
- Lưu thông tin địa điểm được chọn.
- Xử lý chức năng mở và đóng Drawer Menu.
- Kết nối các Component và Screens thông qua Props.

**Hình ảnh giao diện:**

<img width="339" height="661" alt="image" src="https://github.com/user-attachments/assets/0f81edd4-f2fc-46f0-af07-add40449caf8" />

### 4.2. data.js – Dữ liệu địa điểm

- Lưu danh sách 6 địa điểm du lịch.
- Mỗi địa điểm gồm tên, vị trí, giá tham khảo, danh mục và hình ảnh.
- Lưu danh sách các danh mục du lịch.
- Tách dữ liệu khỏi giao diện để dễ dàng chỉnh sửa và tái sử dụng.

**Hình ảnh giao diện:**

<img width="341" height="593" alt="image" src="https://github.com/user-attachments/assets/b127573a-2578-41ed-9c95-3bf0f9788690" />

<img width="322" height="375" alt="image" src="https://github.com/user-attachments/assets/e14d0105-dfb0-45b3-82bd-274dd590f0f4" />

### 4.3. TravelHeader.js – Thanh tiêu đề

- Hiển thị tên ứng dụng TravellingApp.
- Hiển thị biểu tượng du lịch.
- Có nút mở Drawer Menu.
- Tạo thanh tiêu đề dùng chung cho các màn hình.

**Hình ảnh giao diện:**

<img width="334" height="272" alt="image" src="https://github.com/user-attachments/assets/d389cbbb-35be-45d0-9c1b-ce16babb2498" />

### 4.4. DestinationCard.js – Thẻ địa điểm

Mỗi thẻ địa điểm hiển thị:

- Tên địa điểm du lịch.
- Hình ảnh địa điểm.
- Vị trí địa lý.
- Giá tham khảo.
- Nút thêm hoặc bỏ yêu thích.
- Có thể nhấn vào thẻ để xem chi tiết địa điểm.

**Hình ảnh giao diện:**

<img width="161" height="220" alt="image" src="https://github.com/user-attachments/assets/179fa35c-0f6b-4789-95a8-7ff28897416d" />

### 4.5. CategoryList.js – Danh sách danh mục

- Hiển thị các danh mục du lịch.
- Bao gồm Tất cả, Biển, Núi và Thành phố.
- Cho phép người dùng lựa chọn danh mục.
- Làm nổi bật danh mục đang được chọn.
- Lọc danh sách địa điểm theo danh mục.

**Hình ảnh giao diện:**

<img width="329" height="105" alt="image" src="https://github.com/user-attachments/assets/e0f4ab02-6d63-4eea-81f4-f0ee2a7ca74c" />

### 4.6. FavoriteCard.js – Thẻ địa điểm yêu thích

- Tái sử dụng component `DestinationCard`.
- Hiển thị các địa điểm đã được yêu thích.
- Cho phép bỏ địa điểm khỏi danh sách yêu thích.
- Có thể nhấn để xem thông tin chi tiết.

**Hình ảnh giao diện:**

<img width="328" height="233" alt="image" src="https://github.com/user-attachments/assets/85de522a-ff3c-4fe0-bd27-87cd0e20c866" />

### 4.7. ProfileInfo.js – Thông tin cá nhân

Hiển thị thông tin người dùng:

- Hình đại diện.
- Họ và tên.
- Email.
- Số điện thoại.

**Hình ảnh giao diện:**

<img width="337" height="460" alt="image" src="https://github.com/user-attachments/assets/fe5fab02-c655-47ee-9279-ac3c1ce484df" />

### 4.8. BottomMenu.js – Thanh điều hướng dưới

- Hiển thị menu Trang chủ.
- Hiển thị menu Yêu thích.
- Hiển thị menu Cá nhân.
- Cho phép chuyển đổi giữa các màn hình.
- Làm nổi bật tab đang được chọn.

**Hình ảnh giao diện:**

<img width="340" height="71" alt="image" src="https://github.com/user-attachments/assets/b22e7ca3-2cda-44c3-bd5a-d122cd9a5511" />

### 4.9. HomeScreen.js – Trang chủ

- Hiển thị banner giới thiệu ứng dụng.
- Hiển thị hình ảnh du lịch.
- Hiển thị danh sách danh mục.
- Hiển thị 6 địa điểm du lịch.
- Sử dụng `FlatList` để hiển thị danh sách.
- Sử dụng `ScrollView` để cuộn nội dung lên xuống.
- Hỗ trợ lọc địa điểm theo danh mục.

**Hình ảnh giao diện:**

<img width="336" height="652" alt="image" src="https://github.com/user-attachments/assets/68f3b4c9-1911-4cf0-96f7-f9495dfd84fc" />

### 4.10. FavoriteScreen.js – Màn hình yêu thích

- Hiển thị danh sách địa điểm đã lưu yêu thích.
- Cho phép xem chi tiết địa điểm.
- Cho phép bỏ địa điểm khỏi danh sách yêu thích.
- Hiển thị thông báo khi danh sách chưa có địa điểm nào.

**Hình ảnh giao diện:**

<img width="336" height="655" alt="image" src="https://github.com/user-attachments/assets/e2dd8196-6d73-4e29-af05-e6bef5de4141" />

## 5. Tổng kết

Sau khi hoàn thành, ứng dụng TravellingApp có giao diện trực quan, dễ sử dụng và được chia thành nhiều Component và Screens riêng biệt.

**Các chức năng chính:**

- Hiển thị banner giới thiệu du lịch.
- Hiển thị danh sách 6 địa điểm du lịch.
- Lọc địa điểm theo danh mục.
- Xem thông tin chi tiết địa điểm.
- Thêm và xóa địa điểm yêu thích.
- Xem danh sách địa điểm yêu thích.
- Hiển thị thông tin cá nhân.
- Chuyển đổi màn hình bằng Bottom Menu.
- Mở Drawer Menu gồm Giới thiệu, Cài đặt và Liên hệ.

**Công nghệ và kiến thức đã sử dụng:**

- React Native và Expo.
- JavaScript.
- Component và Props.
- `useState` để quản lý trạng thái.
- `FlatList` để hiển thị danh sách.
- `ScrollView` để cuộn nội dung.
- `Image` và `ImageBackground` để hiển thị hình ảnh.
- `Pressable` để xử lý thao tác nhấn.
- `Modal` để tạo Drawer Menu.
- `Flexbox` để bố trí giao diện.
- Tách Component và Screens để tái sử dụng code.

**Lưu ý:** Ứng dụng sử dụng `useState` để mô phỏng việc chuyển đổi màn hình, không sử dụng thư viện React Navigation. Danh sách yêu thích hiện được quản lý bằng trạng thái trong ứng dụng, chưa lưu vào cơ sở dữ liệu hoặc bộ nhớ thiết bị nên sẽ mất khi tải lại ứng dụng.
