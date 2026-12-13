## Ánh xạ từ ràng buộc, từng trường hợp

![Ví dụ lược đồ quan hệ có khóa ngoại](../../docs/assets/schema.svg)

| Mẫu ER | Cách tạo schema quan hệ |
|---|---|
| Thực thể mạnh | Một bảng, chọn PK, tách các phần cần lưu của thuộc tính tổ hợp |
| Thực thể yếu | Một bảng có FK tới bảng chủ và PK gồm khóa chủ + khóa bộ phận |
| Nhị phân 1:1 | Thường đặt FK vào phía tham gia toàn phần, thêm UNIQUE; thêm NOT NULL nếu phía chứa FK bắt buộc tham gia |
| Nhị phân 1:N | Đặt FK phía N trỏ sang phía 1, đặt thuộc tính của quan hệ cùng FK; NOT NULL nếu phía N tham gia toàn phần |
| Nhị phân M:N | Tạo bảng liên kết chứa hai FK; PK thường là cặp FK nếu mỗi cặp có duy nhất một liên kết |
| Thuộc tính đa trị | Bảng có FK chủ và giá trị thuộc tính; PK ghép thường gồm cả hai |
| Quan hệ bậc ≥ 3 | Bảng chứa FK đến từng bên; khóa tối thiểu suy từ bội số và ràng buộc của quan hệ |

Viết bảng trước, rồi chú thích **PK**, **FK**, **UNIQUE** và **NOT NULL**. Với `SUPPLY(Part, Project, Supplier, Price)` mà mỗi cặp Part–Project có tối đa một Supplier, chọn `(Part, Project)` làm PK nếu không có ràng buộc khóa nhỏ hơn. PK ba cột sẽ cho phép một cặp có hai nhà cung cấp, trái nghiệp vụ.

## Ánh xạ chuyên biệt hóa

1. **Bảng cha + bảng con:** ID ở mỗi con vừa là PK vừa là FK về cha. Áp dụng được cho mọi tổ hợp, nhưng total/disjoint cần kiểm thêm.
2. **Chỉ bảng con:** mỗi bảng chứa cả thuộc tính kế thừa. Cần total để khỏi mất các thể hiện không thuộc lớp con. Nếu overlapping, dữ liệu cha có thể lặp và cần đồng bộ.
3. **Một bảng, một cột loại:** phù hợp disjoint. Có thể dùng CHECK để ràng buộc giá trị loại và nhóm cột. Cần quy ước riêng cho trường hợp partial.
4. **Một bảng, nhiều cờ:** hỗ trợ overlapping. Đặt CHECK ít nhất một cờ nếu total; thuộc tính riêng của các lớp có thể NULL theo thiết kế.
5. **Category:** khi các lớp nguồn dùng khóa khác nhau, thiết kế một định danh chung và bảo vệ quy tắc thể hiện đến từ một lớp nguồn phù hợp.

## Ví dụ đã giải

Phòng ban có thể có nhiều nhân viên. Mỗi nhân viên phải thuộc đúng một phòng. `EMPLOYEE(Eid PK, Dno NOT NULL FK → DEPARTMENT)` thực thi điều kiện phía nhân viên. Nếu thêm yêu cầu phòng phải có nhân viên, FK đó vẫn cho phép thêm một phòng chưa có nhân viên. Cần kiểm ở mức quy tắc/giao dịch phù hợp.

Với khám bệnh lặp lại, cặp `(Doctor, Patient)` không đủ làm PK nếu bệnh nhân gặp cùng bác sĩ nhiều lần. Dùng VisitID hoặc bộ cột có bảo đảm duy nhất; ngày khám chỉ đủ khi nghiệp vụ cấm hai lượt cùng ngày.

> **Bẫy khi thi.** FK phía 1 trong 1:N giới hạn sai chiều; FK thiếu UNIQUE trong 1:1 cho phép nhiều hàng trỏ một hàng; NOT NULL ở bảng liên kết không bảo đảm mọi hàng cha có liên kết; PK quá rộng có thể làm yếu ràng buộc.

## Tự thử

Mỗi thẻ sinh viên được cấp cho đúng một sinh viên, mỗi sinh viên được cấp tối đa một thẻ. Chọn nơi đặt FK và thêm ràng buộc.

<details><summary>Đối chiếu lời giải</summary>

Đặt StudentID trong CARD, khai báo FK về STUDENT, NOT NULL và UNIQUE. Cách này cho phép tồn tại sinh viên chưa có thẻ.

</details>

## Đọc sâu và vận dụng

- [Bảy bước ánh xạ qua ví dụ](../04-mapping.md)
- [Tài liệu mapping đầy đủ và COMPANY](../../materials/DB-Chapter4.md)
- [Capstone thiết kế và kiểm ràng buộc](../../labs/06-anime-capstone.md)
