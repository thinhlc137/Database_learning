## Đọc sự cố theo CIA

| Trụ cột | Câu hỏi | Ví dụ vi phạm |
|---|---|---|
| Confidentiality | Ai được thấy dữ liệu? | Người trái phép đọc kết quả thi |
| Integrity | Dữ liệu có chính xác và chống sửa trái phép? | Sửa điểm không có thẩm quyền |
| Availability | Người có quyền truy cập được khi cần? | Dịch vụ tra điểm ngừng hoạt động |

**Authentication** xác minh danh tính. **Authorization** quyết định thao tác nào được phép. **Audit** ghi lại ai đã làm gì và khi nào. **Least privilege** cấp đúng quyền và phạm vi tối thiểu cho nhiệm vụ. Sao lưu và kiểm thử phục hồi hỗ trợ tính sẵn sàng; mã hóa và quản lý khóa giúp giữ bí mật; kiểm soát truy cập và log hỗ trợ nhiều mục tiêu.

## DAC, MAC, RBAC và các chính sách bổ sung

| Mô hình | Quyết định dựa trên |
|---|---|
| DAC | Chủ sở hữu/chủ thể có thẩm quyền cấp hoặc thu hồi quyền trên đối tượng |
| MAC | Nhãn dữ liệu và mức phân loại/clearance theo chính sách hệ thống |
| RBAC | Vai trò công việc, quyền gán vào vai trò và người dùng được gán vai trò |
| ABAC | Thuộc tính của chủ thể, đối tượng, thao tác và ngữ cảnh |

**Bell–LaPadula (bí mật):** trong mô hình mức phân loại đơn giản, “no read up” và “no write down”. Ví dụ chủ thể Secret có thể đọc Confidential nhưng không được ghi xuống Confidential theo quy tắc *, nhằm tránh đưa dữ liệu Secret xuống mức thấp. Quyền thực tế còn có thể phụ thuộc các kiểm soát khác. MLS có thể cho người ở mức khác nhau nhìn các phần dữ liệu khác nhau; polyinstantiation có thể biểu diễn nhiều phiên bản biểu kiến ở các mức để tránh tiết lộ qua ràng buộc tồn tại.

**Bổ sung khi đọc đề:** kiểm soát suy diễn xử lý trường hợp tổng hợp làm lộ thông tin cá nhân; kiểm soát luồng theo dõi thông tin di chuyển giữa mức; chữ ký số hỗ trợ xác thực nguồn và toàn vẹn, mã hóa phục vụ bí mật. Với truy vấn từ ứng dụng, dùng tham số hóa cho **giá trị**, kiểm soát danh sách tên cột/bảng nếu phải chọn định danh động, và giảm quyền kết nối.

## GRANT, REVOKE và đường đi của quyền

`GRANT SELECT ON PROJECT TO A WITH GRANT OPTION` cho A đọc và có khả năng cấp tiếp theo phạm vi đó. Vẽ cạnh có hướng từ người cấp đến người nhận, ghi đối tượng và đặc quyền trên cạnh.

Ví dụ chủ sở hữu → A, chủ sở hữu → B, A → C và B → C đều cấp SELECT trên cùng bảng hợp lệ. Thu hồi từ A với CASCADE loại đường C qua A, nhưng C còn đường độc lập qua B. Với RESTRICT, xem có cạnh cấp tiếp phụ thuộc làm thao tác bị từ chối theo quy tắc đề hoặc DBMS.

View có thể giới hạn hàng/cột được chia sẻ nếu kiểm quyền trên view và bảng gốc phù hợp. Chỉ ẩn một cột trên giao diện không đủ bảo vệ cột đó nếu người dùng còn quyền đọc nguồn.

> **Bẫy khi thi.** Đọc nhãn hướng trong MAC bằng “đọc từ mức cao hơn” và “ghi xuống mức thấp hơn”. Khi thu hồi quyền, giữ mọi đường cấp độc lập còn hợp lệ. Đừng lẫn xác thực thành công với được phép xem bảng.

## Tự thử

Nhân viên đã đăng nhập nhưng tài khoản lương cho phép đọc toàn bộ cột Salary ngoài nhiệm vụ. Giải thích lỗi trực tiếp và nêu một cách giới hạn quyền.

<details><summary>Đối chiếu lời giải</summary>

Xác thực đã thành công. Vấn đề nằm ở authorization và least privilege, đe dọa confidentiality. Có thể cấp quyền truy cập vào view chỉ gồm hàng/cột cần thiết và thu hồi đường đọc trực tiếp bảng gốc nếu không cần.

</details>

## Đọc sâu và vận dụng

- [Dùng sơ đồ quyền cho GRANT/REVOKE](../sql/10-permissions.md)
- [Tài liệu bảo mật đầy đủ](#final-17)
- [Lab giao dịch và tham số hóa](../../labs/05-security.md)
