## Đọc dữ liệu và thứ tự logic

Dùng COMPANY để luyện: EMPLOYEE(Ssn, Dno, Salary, Super_ssn, …), DEPARTMENT(Dnumber, Mgr_ssn, …), PROJECT(Pnumber, Dnum, …), WORKS_ON(Essn, Pno, Hours), DEPENDENT(Essn, Dependent_name, …). Mỗi lần ghép, ghi khóa nối, số hàng dự kiến và phía được giữ. `Dno` chỉ phòng của nhân viên, `Dnum` chỉ phòng quản lý dự án, `Super_ssn` xác định người giám sát, còn `Mgr_ssn` xác định quản lý phòng.

**Thứ tự lập luận:** FROM/JOIN (gồm ON) → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY. Sau đó xét giới hạn dòng nếu câu lệnh dùng. Đây là thứ tự logic; DBMS có thể tối ưu theo cách khác nhưng phải giữ kết quả.

| Nhóm | Cần làm được |
|---|---|
| DDL và ràng buộc | Đọc CREATE/ALTER/DROP; PK, FK, UNIQUE, NOT NULL, CHECK, DEFAULT; nhận ra hành động khi xóa/sửa cha |
| SELECT và biểu thức | Lọc, đặt bí danh, sắp xếp, LIKE, BETWEEN, CASE, DISTINCT và phép tập hợp |
| JOIN | INNER, LEFT/RIGHT/FULL, CROSS, self-join; xác định khóa và multiplicity |
| Aggregate | COUNT/SUM/AVG/MIN/MAX; GROUP BY và HAVING; tránh nhân dữ liệu trước khi tổng hợp |
| Truy vấn con | Scalar, IN, EXISTS, ANY/ALL; phân biệt độc lập và tương quan |
| DML | INSERT, UPDATE, DELETE; xem WHERE, DEFAULT, FK và transaction khi đề có nhiều câu lệnh |

## NULL và logic ba giá trị

`x = NULL`, `x <> NULL` và `NOT (x = NULL)` cho UNKNOWN trong so sánh chuẩn. Dùng `IS NULL` hay `IS NOT NULL`. Lọc WHERE và HAVING chỉ giữ TRUE. ON chỉ ghép khi TRUE. Trong SQL chuẩn, CHECK chấp nhận TRUE hoặc UNKNOWN, nên thêm NOT NULL khi cần cấm thiếu dữ liệu. `FALSE AND UNKNOWN = FALSE`; `TRUE OR UNKNOWN = TRUE`; `NOT UNKNOWN = UNKNOWN`.

`COUNT(*)` đếm hàng; `COUNT(c)` đếm giá trị c khác NULL; `COUNT(DISTINCT c)` đếm giá trị phân biệt khác NULL. `SUM` và `AVG` bỏ qua đầu vào NULL, trả NULL nếu không có giá trị hợp lệ. Với tổng hợp không GROUP BY trên đầu vào rỗng, `COUNT(*)` trả 0 trong một hàng; với GROUP BY trên đầu vào rỗng thì không có nhóm. GROUP BY gom các NULL cùng cột vào một nhóm.

**Đọc nhanh ví dụ.** Với (A,B) là (2,3), (10,NULL), (NULL,4): `SUM(A+B)=5`, `SUM(A)+SUM(B)=19`. Biểu thức bên trong SUM được tính trên từng hàng trước.

## JOIN và lỗi nhân số liệu

```sql
SELECT D.Dnumber, COUNT(P.Pnumber) AS HoustonProjects
FROM DEPARTMENT D
LEFT JOIN PROJECT P
  ON P.Dnum = D.Dnumber AND P.Plocation = 'Houston'
GROUP BY D.Dnumber;
```

- ON lọc những dự án được ghép và giữ phòng chưa có dự án Houston qua hàng nối mở rộng NULL.
- Đưa `P.Plocation = 'Houston'` vào WHERE sẽ loại phòng không ghép và phòng chỉ có dự án ở nơi khác.
- `COUNT(*)` đếm cả hàng mở rộng NULL, khiến phòng rỗng báo ít nhất 1. Đếm PK của phía phải để nhận 0.
- Một nhân viên có hai dự án và ba người phụ thuộc có thể thành sáu hàng nếu cùng JOIN hai nhánh. Dùng EXISTS để kiểm tồn tại, hoặc tổng hợp riêng trước khi ghép. `SUM(DISTINCT Salary)` gộp hai người trùng lương, nên không phải cách sửa tổng tiền lương theo người.

## Nhóm, điều kiện và phép tập hợp

**Trước nhóm:** `WHERE Salary > 40` loại nhân viên trước khi tính AVG. **Sau nhóm:** `HAVING AVG(Salary) > 40` giữ phòng có trung bình vượt 40, xét trên các hàng đã qua WHERE. Cột SELECT không có aggregate thường phải xuất hiện trong GROUP BY (hoặc thỏa phụ thuộc hàm theo dialect/chuẩn áp dụng). Câu hỏi đếm nhóm cần kiểm xem NULL có tạo một nhóm và có WHERE/HAVING nào loại nhóm đó.

`UNION` hợp loại trùng, `UNION ALL` giữ bội số, `INTERSECT` giao, `EXCEPT` hiệu. Hai nhánh cần cùng số cột và kiểu tương thích. Muốn lương cao thứ hai **theo mức lương**, xác định yêu cầu “phân biệt” trước, ví dụ MAX của các lương nhỏ hơn MAX cao nhất.

## Truy vấn con và lượng từ

- **Scalar subquery:** một cột, tối đa một hàng. Không hàng thì giá trị NULL. Nếu nhiều hơn một hàng, SQL chuẩn báo lỗi ở ngữ cảnh scalar, một số dialect có hành vi riêng. Aggregate không GROUP BY thường tạo đúng một hàng.
- **Tương quan:** “cao hơn trung bình phòng của chính mình” cần `E2.Dno = E1.Dno` trong subquery. So với AVG toàn công ty sẽ giải câu khác.
- **IN / NOT IN:** nếu không match và tập con có NULL, `NOT IN` cho UNKNOWN. `NOT EXISTS` kiểm không có hàng khớp theo điều kiện đã viết. Với cột ngoài có NULL, phép so sánh “=” cũng chưa tạo match, nên kiểm xem đề có cần loại NULL bên ngoài.
- **ANY / ALL:** ANY là OR trên các phép so sánh; ALL là AND. Tập rỗng cho ANY = FALSE và ALL = TRUE. Khi có NULL, nếu không tìm được TRUE cho ANY hay FALSE cho ALL, kết quả có thể UNKNOWN. `> ALL` và `> MAX` chỉ được thay an toàn khi đáp ứng điều kiện tập con thích hợp.
- **Mọi dự án:** `NOT EXISTS (dự án yêu cầu WHERE NOT EXISTS (lượt nhân viên làm dự án đó))`. Dự đoán riêng trường hợp phòng không có dự án.
- **EXISTS** quan tâm có hàng, nên `SELECT 1` và `SELECT *` có cùng vai trò trong dạng thông thường. `EXISTS (SELECT COUNT(*) ...)` có thể TRUE ngay cả khi không hàng thỏa, vì truy vấn aggregate vẫn trả một dòng.

## DML và ràng buộc

INSERT bỏ qua cột sẽ nhận DEFAULT nếu có, nếu không thường nhận NULL rồi phải qua kiểm tra. UPDATE thiếu WHERE cập nhật tất cả hàng. DELETE tác động theo hành động FK đã khai báo. `COMMIT` xác nhận giao dịch, `ROLLBACK` hủy phần chưa commit theo ngữ cảnh. Câu hỏi nhiều lệnh cần ghi rõ chạy trong cùng transaction, cùng statement hay độc lập.

> **Bẫy khi thi.** Trước khi chọn giữa hai truy vấn gần giống, thử bốn dữ liệu nhỏ: nhóm rỗng, một NULL, hai hàng trùng giá trị, và hai bản ghi con của cùng hàng cha. Đọc kỹ đề yêu cầu đếm người, đếm lượt hay đếm giá trị phân biệt.

## Tự thử

Bảng T có A = 1, 2, NULL; bảng S có B = 2, NULL. Đếm số hàng của `A IN (SELECT B FROM S)`, `A NOT IN (...)` và `NOT EXISTS (SELECT 1 FROM S WHERE S.B = T.A)`.

<details><summary>Đối chiếu lời giải</summary>

Kết quả là **1, 0, 2**. IN chỉ nhận 2; NOT IN loại 2 vì FALSE và loại 1, NULL vì UNKNOWN. NOT EXISTS giữ 1 và NULL vì không có phép so sánh TRUE.

</details>

## Học và chạy

- [SQL 01–10: DDL, JOIN, NULL, nhóm, truy vấn con, DML, view và quyền](../06-sql.md)
- [SQL 17: bài tập tổng hợp có lời giải](../sql/17-practice-exam.md)
- [Mở xưởng SQL COMPANY](#workshop)
- [40 bài thực hành SQL](../../labs/03-exercises.md)
