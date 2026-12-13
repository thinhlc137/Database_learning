## Chọn đối tượng theo yêu cầu

| Đối tượng | Cách hoạt động | Khi gặp trong câu hỏi |
|---|---|---|
| View | Truy vấn có tên, thường là bảng ảo; materialized view là trường hợp riêng | Che cột/hàng, tái dùng truy vấn; xem khả năng cập nhật |
| Stored procedure | Chạy theo yêu cầu (EXEC trong T-SQL), có tham số, result set và OUTPUT tùy thiết kế | Gói quy trình nghiệp vụ nhiều bước, có thể cập nhật dữ liệu |
| UDF | Nhận tham số, trả scalar hoặc bảng; dùng trong biểu thức/FROM phù hợp | SQL Server hạn chế thay đổi trạng thái CSDL và xử lý lỗi trong UDF |
| Trigger | Tự chạy theo sự kiện; SQL Server hỗ trợ AFTER và INSTEAD OF cho DML | Kiểm quy tắc liên bảng, audit; nghĩ theo tập hàng |
| Cursor | Duyệt tập kết quả từng lượt | DECLARE → OPEN → FETCH → CLOSE → DEALLOCATE |
| Recursive CTE | Thành viên neo và thành viên đệ quy theo điều kiện dừng | Duyệt cây quản lý, đọc số cặp tổ tiên/hậu duệ |

## View cập nhật, trigger và xử lý lỗi

- Một view đơn giản trên một bảng có thể cập nhật nếu cột và thao tác ánh xạ được về bảng gốc. `DISTINCT`, GROUP BY, tổng hợp và JOIN phức tạp thường làm phương án cập nhật trực tiếp không rõ hoặc bị hạn chế. Xét chính xác dialect nếu đề cho thêm dữ kiện.
- `WITH CHECK OPTION` buộc INSERT/UPDATE qua view giữ điều kiện của view. Các ràng buộc bảng gốc vẫn áp dụng độc lập.
- Với SQL Server, `inserted` và `deleted` là các tập hàng. INSERT cho hàng mới, DELETE cho hàng cũ, UPDATE có trước và sau. Một câu UPDATE có thể chạm nhiều hàng. Ghép bằng khóa bất biến khi cần đối chiếu cũ/mới.
- `TRY … CATCH` bao luồng lỗi. `THROW` trong CATCH có thể phát lại lỗi gốc. Khi xử lý giao dịch trong SQL Server cần kiểm trạng thái giao dịch, quyền sở hữu giao dịch và cách rollback theo thiết kế.
- Ví dụ ở khóa T-SQL dùng SQL Server. Lab SQLite trình duyệt minh họa tập kết quả SQL và một số trigger với cú pháp `NEW/OLD` khác.

## Ví dụ đã giải

Một trigger audit mức lương phải ghi mỗi nhân viên thay đổi trong lệnh UPDATE chạm 20 hàng. Thuật toán dùng `INSERT INTO AUDIT … SELECT … FROM inserted i JOIN deleted d ON …`, lọc các thay đổi theo quy ước NULL. Gán `SELECT @salary = Salary FROM inserted` chỉ giữ một giá trị, làm mất thông tin nhiều hàng.

> **Bẫy khi thi.** Đọc DBMS trong đề. Phân biệt thủ tục do người gọi, trigger do sự kiện và function được dùng trong truy vấn. `CLOSE` và `DEALLOCATE` là hai bước khác nhau của cursor.

## Tự thử

Cần một đối tượng nhận mã phòng và dùng trực tiếp trong FROM để lấy danh sách nhân viên. Sau mỗi UPDATE bảng lương, cần tự động ghi lịch sử. Chọn đối tượng cho mỗi nhu cầu.

<details><summary>Đối chiếu lời giải</summary>

Có thể dùng table-valued function cho truy vấn có tham số và trigger DML cho audit tự động.

</details>

## Đọc sâu và vận dụng

- [View và CHECK OPTION](../sql/09-views-assertions.md)
- [SQL 11–16: T-SQL, procedure, UDF, trigger, cursor và xử lý lỗi](../06-sql.md)
- [Thực hành T-SQL trên SQL Server](../../sql/sqlserver/README.md)
