## Đọc một lược đồ quan hệ

Trong `DANG_KY(MaSV, MaLop, NgayDangKy)`, mỗi cột là **thuộc tính**, mỗi hàng là **tuple**, và miền (domain) quy định giá trị hợp lệ của một thuộc tính. Bậc (degree) là số thuộc tính, còn lực lượng (cardinality) của một trạng thái là số tuple. Trong mô hình quan hệ thuần, tuple không có thứ tự và không trùng. Kết quả SQL mặc định có thể giữ hàng trùng, và thứ tự chỉ được bảo đảm khi có ORDER BY phù hợp.

| Khóa | Kiểm tra |
|---|---|
| Superkey | Xác định duy nhất tuple; có thể chứa thuộc tính thừa |
| Candidate key | Superkey tối thiểu theo bao hàm, tức bỏ bất kỳ thuộc tính nào cũng mất tính duy nhất |
| Primary key | Một candidate key được chọn và mọi cột thành phần đều không NULL |
| Alternate key | Candidate key còn lại |
| Foreign key | Giá trị tham chiếu khóa duy nhất phù hợp ở bảng đích, có thể là tự tham chiếu |

“**Tối thiểu**” xét riêng từng khóa. Một lược đồ có thể có khóa ứng viên một cột và khóa ứng viên hai cột cùng lúc. Dữ liệu mẫu đang có giá trị khác nhau chưa đủ chứng minh một thuộc tính là khóa.

## Toàn vẹn và thay đổi trạng thái

| Hiện tượng | Ràng buộc cần xét |
|---|---|
| Điểm nằm ngoài miền cho phép | Domain / CHECK |
| Hai hàng trùng mã định danh | Key / UNIQUE phù hợp |
| Thành phần PK bị NULL | Entity integrity |
| Khóa ngoại khác NULL trỏ tới đối tượng chưa tồn tại | Referential integrity |
| Xóa hàng cha có hàng con | Hành động đã khai báo như NO ACTION/RESTRICT, CASCADE, SET NULL hoặc SET DEFAULT |

FK có thể NULL nếu schema cho phép. Với khóa ngoại ghép, đề có thể chỉ định chế độ MATCH. Trong MATCH SIMPLE thông thường, một thành phần NULL đủ để bỏ qua kiểm tra đối chiếu cho tuple đó. Dùng NOT NULL trên từng cột nếu quan hệ phải tồn tại.

**Ví dụ.** Nếu `MaLop` trong DANG_KY trỏ tới LOP và có `ON DELETE CASCADE`, xóa L01 sẽ xóa đăng ký thuộc L01. Nếu thiết lập SET NULL nhưng `MaLop` thuộc PK, yêu cầu đặt NULL không thành công.

> **Bẫy khi thi.** Dò ràng buộc theo thứ tự: giá trị hợp lệ → khóa/NULL → tham chiếu → hành động dây chuyền. CASCADE từ phép xóa cha ảnh hưởng các hàng con tham chiếu cha đó.

## Tự thử

Hai hàng `(S01,L01)` và `(S01,L02)` có vi phạm PK ghép `(MaSV,MaLop)` không? L03 chưa tồn tại, thêm `(S02,L03)` vi phạm gì?

<details><summary>Đối chiếu lời giải</summary>

Hai hàng đầu có cặp khác nhau nên hợp lệ. Hàng mới vi phạm toàn vẹn tham chiếu nếu MaLop là FK đến LOP.

</details>

## Đọc sâu

- [Khái niệm mô hình quan hệ và ràng buộc](../../materials/DB-Chapter4.md)
- [Lab tạo bảng và thử ràng buộc](../../labs/01-setup.md)
