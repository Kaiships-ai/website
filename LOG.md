# Nhật ký cải tiến trang $10

Kết quả: chờ = chưa trả lời, thích = đã merge, từ chối = đóng không merge (không đề xuất lại).

| Ngày | Số | Ý tưởng | Kết quả |
|---|---|---|---|
| 2026-12-25 | 1 | Màn hình đầu trên điện thoại: dòng gõ nằm cạnh video, video to hơn, hiện lại nhãn "You get this" | thích (PR #32) |
| 2026-12-25 | 2 | Dãy kiểu video mở ra ở cảnh rượt đuổi thay cho khung gần như đen | thích (PR #32) |
| 2026-12-25 | 3 | Dưới nút mua ở thẻ giá: trả tiền trên điện thoại, Polar gửi email, mở trên máy tính (dời từ phần chữ nhỏ) | thích (PR #32) |
| 2026-12-26 | 1 | Màn hình đầu trên điện thoại: thêm ô "Claude Code makes the video on your own computer" giữa dòng gõ và video | thích (PR #34) |
| 2026-12-26 | 2 | Dãy kiểu video trên điện thoại tự chuyển sang kiểu tiếp theo khi hết clip, dừng khi khách vuốt; bấm thẻ bên cạnh để mở | thích (PR #34) |
| 2026-12-26 | 3 | Thẻ giá trên điện thoại: "You get" nằm trên nút mua, xếp hai cột, gọn trong một màn hình 390x664 | thích (PR #34) |
| 2026-12-27 | 1 | Màn hình đầu trên điện thoại: thêm đường "More styles ↓" cạnh dòng "Needs Claude Code", bấm là tới dãy kiểu video | thích (PR #35) |
| 2026-12-27 | 2 | Bấm nút mua nào thì nút đó báo "Opening checkout…" cho tới khi trang thanh toán hiện ra | thích (PR #35) |
| 2026-12-27 | 3 | Dưới nút mua ở thẻ giá: ba bước có hình (trả trên điện thoại, nhận email, mở trên máy tính) thay cho đoạn chữ | thích (PR #35) |
| 2026-12-28 | 1 | Phần hỏi đáp trên điện thoại: thanh nút mua ở đáy màn hình không biến mất nữa | chờ |
| 2026-12-28 | 2 | Thanh trên cùng trên điện thoại: thêm "by @kaiparker.stories" dưới tên gói | chờ |
| 2026-12-28 | 3 | Thẻ giá trên điện thoại: ba hình từ video của gói nằm cạnh giá $10, chỗ trước đây trống | chờ |

## Ghi chú đo
- 2026-12-25: khi video đầu trang to hơn khoảng 39.000 px², Chrome tính khung hình đầu của video là "largest paint" (~1,4 s), dù ảnh cùng cỡ đã hiện lúc ~0,64 s. Đo bằng tools/lcp.cjs.
- 2026-12-26: "largest paint" của cùng một bản nhảy giữa ~0,6 s và ~1,4 s tùy lần, nên so giờ ảnh đầu trang hiện ra (cần khoảng 15 lần).
- 2026-12-27: người soát thấy ghi "15 styles" mà bấm vào chỉ thấy 6 kiểu là hụt, nên đổi thành "More styles".
- 2026-12-28: thẻ giá phải xem cả ở 430 px (điện thoại lớn): dòng "plus your Claude plan" nhảy lên cùng hàng với giá.
- Không dùng điều kiện chiều cao màn hình để đổi bố cục: thanh trình duyệt trượt đi sẽ làm trang nhảy.

## Công cụ (tools/)
Chạy bản build của main và của nhánh ở hai cổng, rồi dùng node với playwright có sẵn. Mọi script chặn Polar và analytics.
- `shots.cjs <url> <thư mục>`: chụp cả trang ở 4 cỡ, sáng và tối
- `peek.cjs <url> <thư mục>`: chụp nhanh 3 chỗ chính
- `check.cjs <main> <nhánh>`: nút mua, màn hình đầu, cuộn ngang, giảm chuyển động, trang phụ
- `perf.cjs <main> <nhánh>`: largest paint, layout shift, cuộn (3 lần, xen kẽ)
- `lcp.cjs <main> <nhánh> [số lần]`: phần tử nào là largest paint, ảnh đầu trang hiện lúc nào
- `video.cjs <main> <nhánh> <scenes.json> <thư mục>`: video so sánh và GIF (scenes.json nằm trong thư mục từng ngày)
- `touch.cjs <main> <nhánh>`: vuốt ngón tay trên dãy kiểu video, thứ tự trong thẻ giá
- `wait.cjs <nhánh> <thư mục>`: trang thanh toán chậm 2,5 giây và máy đếm chậm 2 giây (đều giả), xem nút báo gì, giữ cỡ, trở lại như cũ khi quay về
- `video.cjs` nhận thêm "tap" trong scenes.json để quay cú chạm tay
- `reach.cjs <url...>`: cuộn cả trang trên điện thoại, chỗ nào không có nút mua trên màn hình
- `video.cjs` nhận thêm "mark" trong scenes.json để khoanh một thay đổi nhỏ ở bản mới
