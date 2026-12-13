## Vì sao cần chuẩn hóa?

Trong `DANG_KY(MaSV, MaLop, TenLop, Diem)` nếu (MaSV,MaLop) là khóa còn MaLop → TenLop thì tên lớp lặp theo số sinh viên. Đổi tên phải sửa nhiều hàng (update anomaly), chưa có sinh viên có thể chưa biểu diễn được lớp (insert anomaly), xóa đăng ký cuối có thể mất luôn thông tin lớp (delete anomaly).

## Kiểm từng dạng chuẩn

| Dạng | Điều kiện cần nhớ |
|---|---|
| 1NF | Mỗi giá trị thuộc tính là nguyên tử theo miền được mô hình hóa, bỏ nhóm lặp trong cột |
| 2NF | Đạt 1NF và mọi thuộc tính không prime phụ thuộc đầy đủ vào mọi khóa ứng viên |
| 3NF | Với mọi FD không tầm thường X → A suy được, X là siêu khóa **hoặc** A là prime |
| BCNF | Với mọi FD không tầm thường X → A suy được, X phải là siêu khóa |

Phụ thuộc bộ phận là phụ thuộc vào tập con thực sự của một candidate key. Phụ thuộc bắc cầu có thể gợi vấn đề nhưng dùng tiêu chuẩn chính thức để kết luận 3NF, nhất là khi có nhiều khóa. Khi xét quan hệ con, dùng các FD **chiếu từ F⁺** sang nó.

**Ví dụ.** Với `R(A,B,C)`, `F={AB→C, C→B}`, khóa là AB và AC, mọi thuộc tính đều prime. FD C→B có vế trái chưa là siêu khóa nhưng B prime, nên đạt 3NF và vi phạm BCNF.

## Phân rã có hai phép kiểm độc lập

**Kết nối không mất thông tin (lossless):** với phân rã nhị phân R thành R₁, R₂, kiểm `(R₁ ∩ R₂) → R₁` hoặc `(R₁ ∩ R₂) → R₂` theo F⁺. Tính bao đóng giao rồi xem bao phủ ít nhất một quan hệ con. Nhiều hơn hai quan hệ có thể dùng chase, hoặc chứng minh chuỗi phân rã nhị phân lossless.

**Bảo toàn phụ thuộc:** lấy hợp các FD chiếu lên từng quan hệ con, rồi kiểm tập đó có suy ra mọi FD ban đầu. Nếu thiếu một FD, ràng buộc ấy có thể cần kiểm qua JOIN hoặc cơ chế khác.

- **BCNF:** chọn FD vi phạm X→Y rồi tách thành `X ∪ Y` và `R − (Y − X)`; lặp với FD chiếu. Bước tách có tính lossless nhưng có thể mất bảo toàn.
- **Tổng hợp 3NF:** lấy phủ tối thiểu; tạo quan hệ cho từng vế trái và nhóm vế phải tương ứng; bỏ quan hệ nằm trọn trong quan hệ khác; bổ sung quan hệ chứa một khóa của R nếu chưa có. Phương pháp chuẩn cho phân rã lossless và bảo toàn FD.

### Ví dụ phân rã đến kết luận

Tách ví dụ ABC thành BC và AC. Giao là C. C⁺ = BC nên lossless. Trên BC có C→B; AC không có FD không tầm thường từ F. Từ AB, dùng hợp các FD chiếu không lấy được C; vì vậy mất bảo toàn AB→C. Cả BC và AC đạt BCNF trên các FD chiếu.

> **Bẫy khi thi.** Có giao nhau chưa đủ để lossless. “BCNF nên chắc chắn bảo toàn phụ thuộc” sai. Prime là thuộc tính của **bất kỳ** khóa ứng viên. Một câu kết luận cần nêu riêng dạng chuẩn, lossless và preservation.

## Tự thử

`R(A,B,C)` với `F={A→B, B→C}`. Khóa là A. Tách AB và BC có lossless và bảo toàn không?

<details><summary>Đối chiếu lời giải</summary>

R đạt 2NF, vi phạm 3NF do B→C (B không là siêu khóa, C không prime). Giao B suy ra BC nên lossless. A→B và B→C đều kiểm được trên bảng con nên bảo toàn. Hai bảng con đạt BCNF.

</details>

## Đọc sâu

- [Ví dụ TEACH, điều kiện và dạng chuẩn](../07-normalization.md)
- [Tài liệu FD, chuẩn hóa và phân rã đầy đủ](../../materials/DB-Chapter7.md)
