## Quy trình đọc và vẽ

1. Gạch chân các đối tượng cần quản lý và định danh của chúng.
2. Tìm động từ nối các đối tượng và viết nghĩa của từng vai trò.
3. Cố định **một** thể hiện ở phía đang xét rồi hỏi ít nhất và nhiều nhất bao nhiêu thể hiện ở phía kia.
4. Thử một trường hợp biên, ví dụ phòng ban chưa có nhân viên hoặc nhân viên chưa được xếp phòng.
5. Đặt thuộc tính trên đúng đối tượng hoặc liên kết và ghi rõ giả định chưa được đề quyết định.

![Ví dụ ER theo Chen](../../docs/assets/chen.svg)

| Ký hiệu / khái niệm | Diễn giải |
|---|---|
| 1:1 | Mỗi bên liên kết với tối đa một thể hiện phía kia |
| 1:N | Một thể hiện phía 1 có thể liên kết nhiều thể hiện phía N |
| M:N | Hai bên có thể liên kết nhiều thể hiện phía đối diện |
| Min = 1 | Tham gia toàn phần, đường đôi trong Chen |
| Min = 0 | Tham gia bộ phận, đường đơn trong Chen |
| (min,max) cạnh kiểu thực thể | Theo ký pháp min–max chuẩn, cho biết một thể hiện **của chính kiểu đó** tham gia bao nhiêu lần vào quan hệ |

Chú ý đề có thể dùng Chen với nhãn **1/N trên các nhánh** hoặc **(min,max)**. Khi đề có chú giải khác, đọc theo chú giải đó.

## Đệ quy, liên kết ba ngôi và ràng buộc nghiệp vụ

- **Đệ quy:** EMPLOYEE quản lý EMPLOYEE. Ghi riêng hai vai trò “quản lý” và “người được quản lý”; có thể là một-nhiều và cho phép nhân viên cấp cao không có cấp trên.
- **Ba ngôi:** SUPPLY(Supplier, Part, Project) ghi ai cung cấp linh kiện nào cho dự án nào. Nếu cố định cặp (Part, Project) và chỉ chọn được tối đa một Supplier, ràng buộc là `(Part, Project) → Supplier`. Phải cố định **hai** đầu còn lại.
- **Mất ý nghĩa khi tách:** ba cặp S–P, P–J, S–J cho biết liên kết từng cặp đã từng tồn tại. Nối ba cặp có thể sinh bộ ba từng cặp hợp lệ nhưng lần cung cấp ấy chưa từng xảy ra.
- **Quan hệ cùng đi qua đối tượng thứ ba:** nhân viên cùng phòng ban với dự án chỉ cho biết hai bên có chung phòng. Muốn biết ai tham gia dự án nào phải biểu diễn quan hệ tham gia.
- **Thuộc tính của liên kết:** số giờ một nhân viên làm cho một dự án thuộc WORKS_ON, vì giữ cố định chỉ một đầu vẫn có nhiều giá trị.

## Ví dụ đã giải

Mỗi học phần mở nhiều lớp. Một lớp luôn thuộc đúng một học phần, học phần có thể chưa mở lớp. Theo min–max: HỌC_PHẦN `(0,N)`, LỚP `(1,1)`. Nếu MãLớp chỉ duy nhất trong từng học phần, còn phải kiểm tra phụ thuộc định danh và thêm khóa bộ phận vào mô hình.

> **Bẫy khi thi.** “Tối đa một” bao gồm không có. “Mọi” ràng buộc mức tối thiểu. Tham gia toàn phần không làm quan hệ M:N tự biến thành 1:N. Hình nối cùng hai entity nhưng đổi vai trò, min hoặc max vẫn có thể là mô hình sai.

## Tự thử

Một sinh viên đạt một trong nhiều kết quả thi ở mỗi lần dự thi cùng môn. Mỗi lần thi có ngày và điểm. Có thể lưu duy nhất một dòng cho mỗi cặp (SinhVien, Mon) không?

<details><summary>Đối chiếu lời giải</summary>

Cần lưu từng lần dự thi. Có thể dùng thực thể LẦN_THI gắn với sinh viên và môn, có mã lần thi riêng, hoặc định danh theo (SinhVien, Mon, LanThu) nếu LanThu thực sự duy nhất trong từng cặp.

</details>

## Đọc sâu và vận dụng

- [Phân tích miniworld và vẽ ER](../02-er.md)
- [Capstone thiết kế CSDL](../../labs/06-anime-capstone.md)
