## So sánh hai cách tổ chức

| Cách tiếp cận | Khi phù hợp | Chi phí cần xét |
|---|---|---|
| Tập tin | Một người dùng, dữ liệu nhỏ, thao tác đơn giản | Code thường gắn cấu trúc file, chưa có sẵn cơ chế chia sẻ, ràng buộc và phục hồi ở mức DBMS |
| DBMS | Nhiều người dùng, cần truy vấn linh hoạt, tính nhất quán, phân quyền hoặc phục hồi | Có chi phí vận hành, cấu hình và thiết kế |

Cùng một hệ thống có thể chứa tệp đính kèm trong kho file và lưu metadata, quyền, liên kết trong DBMS. Hãy chọn theo thao tác, chia sẻ và ràng buộc cụ thể trong đề bài.

## Kiến trúc ba lược đồ

![Các tầng của kiến trúc cơ sở dữ liệu](../../docs/assets/architecture.svg)

| Tầng | Câu hỏi nó trả lời | Ví dụ |
|---|---|---|
| External (ngoài) | Người dùng/ứng dụng nhìn phần nào? | View DIEM_CUA_TOI |
| Conceptual (khái niệm toàn CSDL) | CSDL chứa đối tượng và ràng buộc gì? | Sinh viên, lớp, quan hệ đăng ký |
| Internal (trong) | DBMS tổ chức dữ liệu vật lý ra sao? | Page, file, index |

- **Độc lập dữ liệu vật lý:** thay đổi internal mà giữ conceptual. Ví dụ thêm B+ tree mà schema bảng và ứng dụng vẫn giữ giao diện.
- **Độc lập dữ liệu logic:** thay đổi conceptual nhưng giữ external schema cũ thông qua ánh xạ/view. Ví dụ tách bảng rồi giữ view cũ cho ứng dụng. Thường khó hơn vì phải duy trì tập dữ liệu và ngữ nghĩa người dùng nhìn thấy.
- **Client/server:** trình khách gửi yêu cầu đến dịch vụ CSDL. Hai tầng và ba tầng triển khai mô tả cách bố trí phần mềm. Phân loại này có trục khác với external/conceptual/internal.

## Chuỗi thiết kế và ví dụ

Yêu cầu nghiệp vụ → thiết kế ý niệm (ER/EER, độc lập DBMS) → thiết kế luận lý (ánh xạ bảng, khóa, ràng buộc) → thiết kế vật lý (file, index, tổ chức lưu trữ) → triển khai/kiểm thử. Tùy phương pháp, phân tích chức năng có thể được làm song song với thiết kế ý niệm. Chọn đáp án theo giai đoạn mô tả và thuật ngữ đề dùng.

**Ví dụ.** Thêm cột Email vào schema toàn cục và giữ view cũ để ứng dụng tiếp tục chạy là độc lập logic. Chuyển từ heap file sang tổ chức có chỉ mục mà conceptual schema giữ nguyên là độc lập vật lý.

> **Bẫy khi thi.** Đề thường đưa hai thay đổi cùng lúc. Với từng thay đổi hãy xác định *tầng bị thay đổi* và *tầng cần được giữ*. “Ứng dụng chạy tiếp” một mình chưa đủ để phân loại.

## Tự thử

Đội thiết kế vừa chuyển quan hệ ER “đăng ký” thành bảng liên kết, vừa chọn index trên cột khóa ngoại. Mỗi việc thuộc giai đoạn nào?

<details><summary>Đối chiếu lời giải</summary>

Tạo bảng liên kết là thiết kế luận lý. Chọn index là thiết kế vật lý.

</details>

## Đọc sâu

- [Ba lược đồ và độc lập dữ liệu](../01-foundations.md)
- [Cách tiếp cận CSDL và ngôn ngữ CSDL](../../materials/DB-Chapter1.md)
