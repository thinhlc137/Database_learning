## Đổi từ byte sang block

Page/block là đơn vị truyền giữa bộ nhớ và hệ lưu trữ trong mô hình đề. Dùng B = byte/block, R = byte/record, r = số record. Nếu đề giả sử không header, cố định độ dài:

- **Unspanned:** `bfr = floor(B/R)`; `b = ceil(r/bfr)`. Một record phải vừa trong block.
- **Spanned** lý tưởng, bỏ overhead và con trỏ nối: `b = ceil(r × R / B)`. Record có thể qua biên block.
- Nếu đề cho header mỗi block, dùng payload hữu dụng. Tính riêng kích thước record, entry chỉ mục và số lần truy cập; đừng đổi đơn vị ngầm.

Với B=1024, R=100, r=101: unspanned có bfr=10, b=11. Spanned lý tưởng cần ceil(10100/1024)=10 block.

## Nhận dạng chỉ mục theo trường sắp xếp

| Loại trong mô hình tập tin giáo trình | Trường dựng chỉ mục | Entry điển hình |
|---|---|---|
| Primary index | Trường sắp xếp vật lý là khóa | Thưa, mỗi block dữ liệu một entry theo anchor |
| Clustering index | Trường sắp xếp vật lý không phải khóa | Một entry mỗi giá trị nhóm, trỏ đến đầu nhóm |
| Secondary index | Trường khác trường sắp xếp | Dày theo khóa hoặc có một entry mỗi giá trị với danh sách con trỏ/bucket cho giá trị trùng |

“Primary index” ở đây mô tả tổ chức tập tin trong giáo trình. Tên index do một DBMS tự tạo cho PRIMARY KEY có thể dùng quy ước triển khai khác. **Dense/sparse** phụ thuộc điều entry đại diện; đề có thể ghi rõ quy ước khi thuộc tính trùng.

## Tính chi phí theo cấu trúc

1. Xác định số block của dữ liệu hoặc số giá trị/record, tùy loại index.
2. Với mỗi entry gồm key dài K và pointer dài P, `bfrI = floor(B/(K+P))`. Số block index mức đầu là `ceil(entries/bfrI)`.
3. Mức kế tiếp thường có một entry mỗi block mức ngay dưới; lặp đến khi root còn một block.
4. Tra cứu theo mô hình mỗi mức đọc một block rồi đọc block dữ liệu nếu cần. Trừ root cache nếu đề nói root đã ở RAM. Nếu secondary index trỏ đến bucket hoặc tra nhiều record rải rác, cộng các I/O đó theo giả thiết. Nếu đề nhị phân trên một mức index sắp xếp, tính chi phí trên **block index** trước khi cộng truy cập dữ liệu.

**Ví dụ.** 10.000 record, R=100, B=1024, unspanned ⇒ 1.000 block dữ liệu. Primary sparse index: 1.000 entry, entry 16 byte ⇒ 64 entry/block, mức 1 có 16 block. Mức 2 có 16 entry, 1 block. Giả sử đọc hai mức và lấy một record: 3 I/O nếu chưa cache.

### So sánh khi đề cho nhiều đường truy cập

| Đường truy cập | Cách đếm trong mô hình đề |
|---|---|
| Quét tuần tự 600 block dữ liệu | Tối đa 600 lượt đọc nếu không có chỉ mục và có thể phải đọc hết |
| Tìm kiếm nhị phân trên 16 block index sắp xếp | Tối đa 5 lượt đọc theo nhị phân chuẩn, rồi thêm 1 lượt đọc data nếu chỉ lấy một record. Khi đề quy định công thức làm tròn riêng, áp dụng công thức ghi trong đề. |
| Duyệt index nhiều mức với root nằm sẵn trong RAM | Trừ một lượt đọc so với trường hợp phải đọc root từ đĩa |
| Lấy 40 record qua secondary index và bucket | Cộng I/O tra index, I/O đọc bucket và số **block dữ liệu khác nhau** chứa các record. Nếu mỗi record rải ở một block khác nhau thì phần dữ liệu là 40 I/O. |
| Lấy các record cùng khóa nhóm trên file đã sắp vật lý | Sau khi tìm đầu nhóm, đọc các block liên tiếp để lấy nhóm. Chốt có cần truy cập thêm một block để phát hiện hết nhóm theo giả thiết đề. |

![Đường tra cứu trong B+ tree](../../docs/assets/bplus.svg)

B+ tree giữ cân bằng, các node trong dẫn đường, lá chứa entry dữ liệu/tham chiếu và thường nối nhau để quét theo khoảng. Hash hữu ích cho tra bằng chính xác, không hỗ trợ quét khoảng theo thứ tự như B+ tree. Thêm index có lợi cho một số truy vấn đọc nhưng cập nhật thường tốn thêm công ghi và duy trì.

> **Bẫy khi thi.** Tính floor khi hỏi chứa tối đa bao nhiêu entry/block, dùng ceil khi hỏi cần bao nhiêu block. Entry chưa phải block. Đừng quên block dữ liệu hoặc cho rằng mỗi bản ghi chắc chắn ở một block khác khi đề chưa nói.

## Tự thử

File sắp theo DeptId, có nhiều hàng cùng DeptId; index riêng xây trên Email duy nhất, Email không quyết định thứ tự vật lý. Phân loại cả hai.

<details><summary>Đối chiếu lời giải</summary>

DeptId là clustering index; Email là secondary index trên khóa ứng viên, dày trong mô hình giáo trình.

</details>

## Đọc sâu và vận dụng

- [Storage, index và công thức](../08-storage.md)
- [Bài đọc đầy đủ về lưu trữ và chỉ mục](../../materials/DB-Chapter8.md)
- [Mở công cụ tính block và chỉ mục nhiều mức](#workshop/storage)
