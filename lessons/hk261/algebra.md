## Các phép phải đọc được

| Phép | Làm gì | Bẫy |
|---|---|---|
| σ điều kiện | Chọn hàng | Giữ nguyên thuộc tính |
| π danh sách | Chọn cột | Loại tuple trùng theo ngữ nghĩa tập hợp |
| ρ | Đổi tên quan hệ hoặc thuộc tính | Dùng để tự nối và để chuẩn bị phép tập hợp |
| × | Tích Descartes | Mọi cặp hàng, lực lượng tích nếu đầu vào là tập |
| ⋈θ | Ghép theo điều kiện | Tương đương σθ(R × S) |
| Natural join | Ghép bằng nhau trên **tất cả** tên cột chung | Trùng tên tình cờ có thể làm mất hàng |
| ∪, ∩, − | Hợp, giao, hiệu | Cần tương thích hợp; hiệu có hướng |
| ÷ | Tìm đối tượng liên quan đến mọi giá trị ở tập yêu cầu | Chốt ứng viên đến từ đâu |

![Các phép toán trên bảng trung gian](../../docs/assets/algebra.svg)

**Union compatibility:** cùng bậc, miền tương thích theo vị trí; đổi tên khi ký pháp cần. Lược đồ kết quả thường lấy tên từ toán hạng trái theo quy ước của bài. SQL `UNION` bỏ trùng, `UNION ALL` giữ trùng. Các phép đại số cơ bản ở bài này dùng tập hợp.

## Làm bài từng bước

Cho `WORK(MaNV, DuAn)={(A,P), (A,Q), (B,P), (C,R)}`. Với `REQ(DuAn)={P,Q}`, kết quả `WORK ÷ REQ` là `{A}`.

Một cách viết phép chia: lấy `CAND = π_MaNV(WORK)`, tạo mọi cặp `CAND × REQ`, lấy hiệu với WORK để tìm cặp còn thiếu, chiếu MaNV trên những cặp thiếu rồi loại khỏi CAND. Nếu REQ rỗng, tất cả CAND thỏa. Nếu SQL duyệt toàn bộ EMPLOYEE thay cho CAND, người chưa có WORK cũng được lấy khi REQ rỗng.

**Đọc tương đương.** `π_Dno(σ_Salary>40(EMP))` tương ứng với `SELECT DISTINCT Dno FROM EMP WHERE Salary > 40`. Nếu hai nhân viên lương cao cùng phòng thì SQL thiếu DISTINCT có thể trả hai hàng, đại số quan hệ trả một tuple phòng.

> **Bẫy khi thi.** Kiểm tra tên cột và tập kết quả sau mỗi phép. “Không có dự án bị thiếu” khác “có một dự án đã làm”. Trực giác về natural join cần được kiểm bằng danh sách thuộc tính chung.

## Tự thử

R(A) = {1,2,4}, S(B) = {2,3}. Sau khi tương thích tên thuộc tính, `S − R` và `R − S` có gì?

<details><summary>Đối chiếu lời giải</summary>

S − R chứa duy nhất 3, R − S chứa 1 và 4. Hiệu có hướng. Tên cột thường theo toán hạng trái, trừ khi đã dùng phép đổi tên.

</details>

## Đọc sâu và vận dụng

- [Giải đại số quan hệ bằng bảng trung gian](../05-algebra.md)
- [Đại số quan hệ đầy đủ](../../materials/DB-Chapter5.md)
- [Truy vấn con và phép chia bằng SQL](../sql/07-subqueries-quantifiers.md)
