## Dùng bản đồ HK261

Đề thi có **50 câu trắc nghiệm, 90 phút**, mỗi câu chọn **một đáp án đúng nhất**, được tham khảo **2 tờ A4**. Bảng số câu nằm ngay trong bản đồ chương. Dùng thời lượng trung bình 1 phút 48 giây/câu để cân nhắc việc đánh dấu một câu và quay lại.

| Vòng học | Mục tiêu | Bài cần làm |
|---|---|---|
| 1. Dựng nền | Đi hết 14 bài, giải ví dụ mà chưa mở đáp án | Vẽ mô hình đăng ký môn, viết bảng và PK/FK |
| 2. Tập trung | SQL, ER/EER và ánh xạ chiếm nhiều câu, tiếp theo là FD/chuẩn hóa | Dự đoán output, vẽ min–max và lập bảng bao đóng bằng tay |
| 3. Thi thử | Canh 90 phút, đánh dấu câu cần quay lại | Nộp đề, đọc cả lý do chọn sai và làm lại trong mục Câu sai |

## Nhận diện dạng ra đề từ các quiz đã đọc

| Mẫu tham khảo | Dạng bài nên tập |
|---|---|
| Quiz 1 | Tình huống DBMS và độc lập dữ liệu; đọc ERD, vai trò và bội số ba ngôi |
| Quiz 2 | EER total/disjoint và mapping; thực thể yếu, khóa bộ phận, liên kết lặp |
| Quiz 3 | Đọc kết quả SQL, NULL/nhóm/outer join, phân rã BCNF, thủ tục và chỉ mục |
| Practice 7 | COMPANY, đối chiếu truy vấn, DDL và truy vấn con |
| Practice 9 | Primary, clustering và secondary index; tính số block và chỉ mục nhiều mức |
| Practice 12–13 | Trộn chủ đề, điều kiện biên, đường GRANT, bội số, tập rỗng, trigger và FD |

Các bài luyện được biên soạn với tình huống và dữ liệu mới. Quiz mẫu dùng để chọn **dạng câu hỏi**. Số câu từng chủ đề lấy trực tiếp từ ma trận HK261.

## Ôn bẫy theo dấu hiệu

| Gặp trong đề | Hành động trước khi chọn |
|---|---|
| “đúng nhất”, “sai”, “không thể” | Khoanh từ phủ định. Tìm một dấu hiệu loại trừ rõ ràng cho mỗi đáp án nhiễu. |
| Đổi index hay lược đồ | Xác định tầng đổi trước. Tầng internal đổi là vật lý, conceptual đổi nhưng giữ external là logic. |
| Mọi / tối đa / có thể đồng thời | Tách min và max; khi EER thì tách total/partial khỏi d/o. Với ba ngôi, cố định cặp hai đầu. |
| Chọn sơ đồ bảng | Viết PK rồi FK, kiểm UNIQUE, NOT NULL và ràng buộc chưa enforce. |
| COUNT, LEFT JOIN, NULL | Lập các hàng nối, gắn NULL cho phía thiếu, đếm đúng biểu thức. |
| Tương đương SQL | Thử một hàng NULL, một nhóm không match, hai hàng trùng giá trị và tập con rỗng. |
| Bao đóng, chuẩn hóa | Viết X⁺ và mọi khóa; ghi prime; dùng FD chiếu; kiểm lossless và preservation riêng. |
| Block, entry, access | Ghi đơn vị từng dòng, floor sức chứa và ceil số block. Tính cả truy cập data nếu đề yêu cầu. |
| REVOKE hoặc MAC | Vẽ đường quyền còn tồn tại; với nhãn bí mật, đọc không lên và ghi không xuống. |

## Nội dung gợi ý cho hai tờ A4

**Tờ 1 – Mô hình và truy vấn.** Vẽ mini COMPANY với bốn cặp khóa nối; viết bảng mapping 1:1, 1:N, M:N, weak, multivalue và ternary; tóm tắt hai trục EER; ghi thứ tự logic SQL, bảng COUNT/NULL, sơ đồ ON/WHERE và mẫu phủ định kép. Chừa một ví dụ NOT IN/NOT EXISTS và một ví dụ double-count.

**Tờ 2 – Tính tay và bảo mật.** Ghi thuật toán X⁺, điều kiện 2NF/3NF/BCNF, phép kiểm giao cho lossless, kiểm FD chiếu, bfr và số block từng mức, bảng primary/clustering/secondary, CIA, DAC/MAC/RBAC và đồ thị cấp quyền. Chừa chỗ cho các lỗi cá nhân đã gặp khi thi thử.

## Nguồn dùng trong bản HK261

- **Chuẩn phạm vi và thể thức:** FinalExam_Matrix_261.pdf.
- **Mẫu câu:** ba Quiz và bốn Practice Exercise trong thư mục Quiz_Ontap. Các ví dụ dạng sơ đồ và truy vấn trong Nội dung ôn thi.pdf cũng được dùng để chọn dạng bài tập.
- **Bài đọc chuyên sâu:** các chương CO2013 và khóa SQL 4A/4B có sẵn. Mục DB-Final nguyên bản gắn thông tin HK252; dùng trang này và bản đồ HK261 cho thể thức, số câu và phân bổ ôn.
- **Tham khảo cách tổ chức giao diện:** [LearningByMySelf](https://github.com/thinhlc137/LearningByMySelf), gồm bản đồ chương, lab, luyện theo chương, thi thử, sổ câu sai và tiến độ cá nhân.
