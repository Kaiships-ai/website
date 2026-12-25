# Nhật ký cải tiến trang $10

Kết quả: chờ = chưa trả lời, thích = đã merge, từ chối = đóng không merge (không đề xuất lại).

| Ngày | Số | Ý tưởng | Kết quả |
|---|---|---|---|
| 2026-12-25 | 1 | Màn hình đầu trên điện thoại: dòng gõ nằm cạnh video, video to hơn, hiện lại nhãn "You get this" | chờ |
| 2026-12-25 | 2 | Dãy kiểu video mở ra ở cảnh rượt đuổi thay cho khung gần như đen | chờ |
| 2026-12-25 | 3 | Dưới nút mua ở thẻ giá: trả tiền trên điện thoại, Polar gửi email, mở trên máy tính (dời từ phần chữ nhỏ) | chờ |

## Ghi chú đo
- 2026-12-25: khi video đầu trang to hơn khoảng 39.000 px², Chrome tính khung hình đầu của video là "largest paint" (~1,4 s), dù ảnh cùng cỡ đã hiện lúc ~0,64 s. Đo bằng tools/lcp.cjs.
- Không dùng điều kiện chiều cao màn hình để đổi bố cục: thanh trình duyệt trượt đi sẽ làm trang nhảy.

## Công cụ (tools/)
Chạy bản build của main và của nhánh ở hai cổng, rồi dùng node với playwright có sẵn. Mọi script chặn Polar và analytics.
- `shots.cjs <url> <thư mục>`: chụp cả trang ở 4 cỡ, sáng và tối
- `peek.cjs <url> <thư mục>`: chụp nhanh 3 chỗ chính
- `check.cjs <main> <nhánh>`: nút mua, màn hình đầu, cuộn ngang, giảm chuyển động, trang phụ
- `perf.cjs <main> <nhánh>`: largest paint, layout shift, cuộn (3 lần, xen kẽ)
- `lcp.cjs <main> <nhánh> [số lần]`: phần tử nào là largest paint, ảnh đầu trang hiện lúc nào
- `video.cjs <main> <nhánh> <scenes.json> <thư mục>`: video so sánh và GIF (scenes.json nằm trong thư mục từng ngày)
