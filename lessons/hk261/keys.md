## Phụ thuộc hàm (FD) bắt đầu từ nghiệp vụ

`X → Y` nghĩa là với mọi trạng thái hợp lệ, hai tuple bằng nhau trên toàn bộ X phải bằng nhau trên Y. Ví dụ mỗi phòng xác định bằng (Tòa, SốPhòng), sức chứa cố định cho phòng, nên `(Tòa,SốPhòng) → SứcChứa`. SốPhòng riêng lẻ chưa đủ nếu hai tòa có cùng số phòng.

**Phản ví dụ:** hai hàng cùng X và khác Y bác bỏ FD trên dữ liệu đó. Một bảng hiện tại tình cờ thỏa FD chưa chứng minh quy tắc nghiệp vụ áp dụng cho mọi trạng thái.

## Suy diễn và bao đóng

Tiên đề Armstrong: phản xạ (Y ⊆ X ⇒ X → Y), tăng trưởng (X → Y ⇒ XZ → YZ), bắc cầu (X → Y và Y → Z ⇒ X → Z). Tách, hợp và giả bắc cầu suy được từ các tiên đề.

**Tính X⁺:**

1. Viết tập đã biết ban đầu là X.
2. Quét FD. Nếu toàn bộ vế trái đã biết, thêm toàn bộ vế phải.
3. Lặp tới khi không có thuộc tính mới.
4. `X → Y` suy được khi và chỉ khi `Y ⊆ X⁺`.

Cho `R(A,B,C,D,E)`, `F={A→B, B→C, CD→E}`. `(AD)⁺` đi qua AD → ABD → ABCD → ABCDE. `A⁺=ABC`; `D⁺=D`. AD là khóa. A và D không xuất hiện ở vế phải của các FD đã tách, nên mọi khóa phải chứa A,D; AD đã đủ và tối thiểu, là khóa ứng viên duy nhất.

## Tìm tất cả khóa

Tìm thuộc tính bắt buộc từ các FD không tầm thường. Tính bao đóng tập bắt buộc. Nếu thiếu, thêm từng tổ hợp thuộc tính còn lại, đi từ tập nhỏ đến lớn và bỏ qua mọi tập chứa khóa đã tìm. Kiểm tính tối thiểu bằng cách thử bỏ từng thuộc tính. Thuộc tính **prime** xuất hiện trong ít nhất một khóa ứng viên, kể cả khóa chưa được chọn làm PK.

**Ví dụ nhiều khóa.** Với `F={AB→C, C→B}` trên ABC, A bắt buộc. A không đủ; AB và AC đều đủ và tối thiểu. Các candidate key là AB và AC. Superkey là AB, AC, ABC. Khi có nhiều khóa, hợp các họ siêu khóa có thể trùng nhau; đừng cộng số lượng từng họ mà quên giao.

## Tương đương và phủ tối thiểu

- F suy ra G khi từng `X → A` trong G có A thuộc X⁺ theo F. F và G tương đương khi kiểm được **cả hai chiều**.
- Tách vế phải thành từng thuộc tính. Với mỗi `X → A`, thử bỏ từng thuộc tính bên trái bằng bao đóng của vế trái rút gọn dưới tập FD hiện hành.
- Kiểm một FD dư bằng cách **tạm bỏ FD đó**, rồi tính bao đóng vế trái. Nếu vẫn suy được vế phải, bỏ được FD.
- Phủ tối thiểu có thể không duy nhất, nhưng phải tương đương và không còn phần dư theo quy ước áp dụng.

> **Bẫy khi thi.** Không kết luận X → Y chỉ vì X và Y xuất hiện gần nhau. Khi tính khóa hãy kiểm đủ **và** tối thiểu. Khi xét “FD nào không suy ra”, tính riêng bao đóng của vế trái từng phương án.

## Tự thử

`R(A,B,C,D)`, `F={A→B, B→A, C→D}`. Tìm mọi khóa ứng viên và thuộc tính prime.

<details><summary>Đối chiếu lời giải</summary>

C bắt buộc. C chỉ cho CD. Thêm A hoặc B đều cho ABCD; thử bỏ một thuộc tính đều mất bao phủ. Khóa AC, BC; prime là A, B, C.

</details>

## Đọc sâu và vận dụng

- [FD, bao đóng và phủ tối thiểu](../07-normalization.md)
- [Lab tính tay rồi đối chiếu công cụ](../../labs/04-fd-storage.md)
- [Mở công cụ bao đóng](#workshop/fd)
