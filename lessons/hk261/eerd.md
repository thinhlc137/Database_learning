## Kế thừa và hai trục ràng buộc

Nếu SINH_VIÊN là subclass của NGƯỜI_DÙNG, mỗi sinh viên là một người dùng, kế thừa định danh, thuộc tính và các quan hệ phù hợp của superclass. Subclass có thể bổ sung thuộc tính và quan hệ riêng. **Specialization** đi từ lớp chung xuống lớp chuyên biệt. **Generalization** nhận diện phần chung của nhiều kiểu rồi tạo lớp cha.

![Hai trục của chuyên biệt hóa](../../docs/assets/specialization.svg)

| Từ khóa | Điều kiện trên một thể hiện lớp cha |
|---|---|
| Disjoint (d) | Tối đa một lớp con |
| Overlapping (o) | Có thể thuộc nhiều lớp con |
| Total (đường đôi) | Ít nhất một lớp con |
| Partial (đường đơn) | Có thể không thuộc lớp con nào |

Tổng hợp: total + disjoint là **đúng một**; partial + disjoint là **0 hoặc 1**; total + overlap là **ít nhất 1, có thể nhiều**; partial + overlap cho phép từ 0 đến nhiều.

Tư cách thành viên lớp con có thể xác định bằng điều kiện trên dữ liệu (ví dụ thuộc tính HinhThucLuong), hoặc do người có quyền gán theo nghiệp vụ. Kiểm riêng ràng buộc về cách vào lớp, tính bao phủ và trường hợp thuộc nhiều lớp. Một superclass có thể có nhiều nhóm chuyên biệt hóa độc lập.

## Hai trường hợp dễ nhầm

- **Shared subclass** là tập con của giao các superclass. TRỢ_GIẢNG là cả SINH_VIÊN lẫn NHÂN_VIÊN, kế thừa từ cả hai.
- **Category / union type** là tập con của hợp các kiểu thành phần. CHỦ_SỞ_HỮU có thể là CÁ_NHÂN hoặc TỔ_CHỨC. Nếu hai nguồn định danh khác nhau, khi ánh xạ thường cần khóa thay thế chung kèm ràng buộc nguồn.

## Ví dụ đã giải

TÀI_KHOẢN chia thành NGƯỜI_MUA và NGƯỜI_BÁN, người dùng có thể vừa mua vừa bán; tài khoản mới có thể chưa kích hoạt vai trò nào. Đây là partial + overlapping. Nếu thêm quy định mọi tài khoản phải có ít nhất một vai trò, đổi partial thành total. Overlapping vẫn giữ nguyên.

> **Bẫy khi thi.** “Có thể đồng thời thuộc hai lớp” không nói về total/partial. “Thuộc lớp con thì thuộc lớp cha” đúng theo ISA. Chiều ngược lại chỉ suy ra **thuộc ít nhất một lớp con** khi có total. Một tổng quát hóa khác trên cùng superclass cần được xét riêng.

## Tự thử

NGƯỜI_LÀM_VIỆC chuyên biệt thành LƯƠNG_GIỜ và LƯƠNG_THÁNG. Mỗi người phải có đúng một hình thức trả lương. Một chuyên biệt hóa khác chia thành THƯ_KÝ và KỸ_SƯ, đề không phát biểu ràng buộc liên hệ giữa hai chuyên biệt hóa. Có thể có thư ký nhận lương giờ không?

<details><summary>Đối chiếu lời giải</summary>

Có thể. Ràng buộc total + disjoint chỉ áp dụng trong nhóm hình thức trả lương. Muốn cấm thư ký nhận lương giờ cần một ràng buộc nghiệp vụ bổ sung.

</details>

## Đọc sâu

- [Xem thêm các tổ hợp EER và ví dụ](../03-eer.md)
- [Tài liệu đầy đủ về kế thừa, hierarchy và category](../../materials/DB-Chapter3.md)
