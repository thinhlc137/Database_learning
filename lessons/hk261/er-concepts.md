## Từ danh từ nghiệp vụ đến kiểu thực thể

**Entity** là một đối tượng cụ thể, ví dụ sinh viên S01. **Entity type** mô tả nhóm đối tượng cùng cấu trúc, ví dụ SINH_VIEN. **Entity set** là tập thể hiện của kiểu đó tại một thời điểm. **Relationship type** mô tả liên kết như ĐĂNG_KÝ giữa SINH_VIEN và LOP. **Relationship instance** là một liên kết cụ thể, ví dụ S01 đăng ký L01.

| Khái niệm | Ví dụ | Ký pháp Chen thường gặp |
|---|---|---|
| Thực thể mạnh | SINH_VIEN có MaSV duy nhất | Hình chữ nhật |
| Thuộc tính khóa | MaSV | Gạch chân |
| Thuộc tính tổ hợp | Địa chỉ gồm đường, quận, mã vùng | Elip mẹ nối các elip thành phần |
| Thuộc tính đa trị | Một sinh viên có nhiều số điện thoại | Elip nét đôi |
| Thuộc tính dẫn xuất | Tuổi tính từ ngày sinh | Elip nét đứt |
| Thực thể yếu | NGƯỜI_PHỤ_THUỘC định danh theo nhân viên và Tên | Chữ nhật đôi, quan hệ định danh hình thoi đôi |

**Thuộc tính khóa có thể gồm nhiều thành phần.** Ngày sinh có thể lưu và tuổi dẫn xuất. Với số điện thoại, nếu số có chủ sở hữu độc lập, thời hạn sử dụng hoặc các quan hệ riêng, có thể cần kiểu thực thể riêng tùy nghiệp vụ.

## Thực thể yếu và định danh

Giả sử tên người phụ thuộc chỉ duy nhất trong phạm vi từng nhân viên. `Tên` là khóa bộ phận (partial key). Định danh đầy đủ là `(MaNV, Tên)`. Mỗi người phụ thuộc phải có chủ sở hữu theo quan hệ định danh, vì thế phía thực thể yếu tham gia toàn phần. Hình chữ nhật đôi nói đến phụ thuộc định danh. Sự tồn tại của một FK đơn thuần chưa đủ để kết luận một thực thể là yếu.

## Ví dụ đã giải

Một sinh viên tham gia câu lạc bộ với vai trò khác nhau ở mỗi câu lạc bộ. `VaiTro` mô tả từng lần tham gia, nên đặt trên quan hệ THAM_GIA. `NgàySinh` mô tả riêng sinh viên nên đặt trên SINH_VIEN.

> **Bẫy khi thi.** Elip đôi là đa trị. Quan hệ “có thông tin bắt buộc” cũng chưa quyết định có phải quan hệ định danh. Hãy thử hai thể hiện khác chủ sở hữu nhưng trùng khóa bộ phận.

## Tự thử

`Số ghế` duy nhất trong từng phòng chiếu. Hai phòng đều có ghế A01. Nếu GHẾ được định danh theo phòng, khóa bộ phận và định danh đầy đủ là gì?

<details><summary>Đối chiếu lời giải</summary>

Khóa bộ phận là SốGhế. Định danh đầy đủ là (MãPhòng, SốGhế). GHẾ tham gia toàn phần trong quan hệ định danh với PHÒNG.

</details>

## Đọc sâu

- [Thực thể, thuộc tính và ký pháp Chen](../02-er.md)
- [Toàn bộ bài ER](../../materials/DB-Chapter2.md)
