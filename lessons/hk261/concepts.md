## Từ dữ liệu đến hệ cơ sở dữ liệu

Hãy lấy hệ thống đăng ký học phần làm ví dụ. Trường cần lưu sinh viên, lớp học phần và lượt đăng ký. Khi hai sinh viên tranh ghế cuối, hệ thống phải bảo vệ quy tắc sức chứa. Khi giảng viên tra danh sách lớp, hệ thống chỉ hiển thị dữ liệu mà giảng viên được phép xem.

| Thuật ngữ | Vai trò | Ví dụ |
|---|---|---|
| Database (CSDL) | Tập dữ liệu liên quan được tổ chức | Các bảng SINH_VIEN, LOP, DANG_KY và dữ liệu của trường |
| DBMS (hệ quản trị) | Phần mềm định nghĩa, lưu trữ, truy vấn, cập nhật và kiểm soát truy cập | PostgreSQL, SQL Server, SQLite |
| Database system (hệ CSDL) | CSDL, DBMS, ứng dụng và môi trường/người vận hành liên quan | Cổng đăng ký, DBMS, dữ liệu, sinh viên, quản trị viên |
| Data model | Khái niệm để mô tả dữ liệu, quan hệ, ràng buộc và thao tác | Mô hình quan hệ dùng bảng, khóa và phép toán |
| Schema (lược đồ) | Thiết kế của một CSDL cụ thể | DANG_KY(MaSV, MaLop) có khóa ghép |
| State / instance | Dữ liệu tại một thời điểm | Hôm nay lớp L01 có 28 lượt đăng ký |

## Cơ chế và dấu hiệu nhận diện khi thi

- **Catalog / metadata:** DBMS lưu mô tả bảng, cột, ràng buộc và quyền. Nhìn thấy DBMS tra cứu cấu trúc của chính dữ liệu thì nghĩ đến tính tự mô tả.
- **Chia sẻ dữ liệu và xử lý đồng thời:** nhiều người truy cập cùng một nguồn mà vẫn kiểm soát xung đột. Giữ đúng ghế cuối cần giao dịch/ràng buộc thích hợp.
- **Nhiều khung nhìn:** các nhóm người dùng thấy phần dữ liệu phù hợp nhu cầu của họ. View có thể là một công cụ thực hiện.
- **Toàn vẹn:** dữ liệu tuân thủ quy tắc như mã SV duy nhất, lớp được tham chiếu tồn tại. **Bảo mật** kiểm soát ai được đọc/ghi. **Phục hồi** hỗ trợ khôi phục trạng thái sau lỗi.
- **Redundancy có kiểm soát:** CSDL giúp giảm sao chép không đồng bộ. Cache, replica hoặc index vẫn có thể được duy trì có chủ đích.
- **Vai trò:** DBA quản trị quyền, backup, cấu hình và vận hành, nhà thiết kế xác định schema, lập trình viên xây ứng dụng, người dùng cuối thao tác qua ứng dụng hoặc truy vấn.

## Ví dụ đã giải

Quản trị viên tạo bảng `LOP(MaLop, SucChua)`, sau đó thêm hàng `('L01', 40)`. Lệnh tạo bảng thay đổi schema; lệnh thêm hàng thay đổi state. Nếu hệ thống cho hai yêu cầu đăng ký đồng thời cùng tiêu thụ một ghế, điều cần xem đầu tiên là cách giao dịch và thao tác cập nhật bảo vệ ràng buộc sức chứa.

> **Bẫy khi thi.** Từ “tập hợp dữ liệu liên quan” mô tả database. Từ “phần mềm tạo, quản lý và truy vấn” mô tả DBMS. Cụm “tất cả bản sao luôn biến mất” là phát biểu quá mức.

## Tự thử

Trưởng khoa xem số lượng sinh viên từng lớp, giảng viên chỉ thấy danh sách lớp mình dạy. Sau đó DBA hồi phục dữ liệu từ bản sao lưu. Gọi tên hai khả năng DBMS tương ứng.

<details><summary>Đối chiếu lời giải</summary>

Nhiều khung nhìn, kết hợp phân quyền nếu đề nhấn mạnh giới hạn người được xem. Hành động thứ hai là phục hồi dữ liệu.

</details>

## Đọc sâu

- [Lý thuyết nền tảng đầy đủ](../01-foundations.md)
- [Database Approach, chức năng và catalog](../../materials/DB-Chapter1.md)
