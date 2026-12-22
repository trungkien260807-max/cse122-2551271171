# CSE122 · Phát triển ứng dụng Web cơ bản

**Vũ Trung Kiên · MSSV 2551271171**

[Liên hệ qua GitHub](https://github.com/trungkien260807-max)

Kho bài thực hành gồm 30 trang web độc lập. Chương 4 dùng Bootstrap 6.0.0-alpha.2 để tạo bố cục thích ứng, kiểm tra biểu mẫu và điều khiển các thành phần tương tác.

## Cách chạy

1. Giải nén nếu đang xem bản ZIP.
2. Kết nối Internet để trình duyệt nạp Bootstrap từ jsDelivr.
3. Mở tệp `index.html` của bài cần xem bằng Chrome hoặc Edge. Có thể dùng Live Server trong VS Code.
4. Thu hẹp cửa sổ để kiểm tra cách xếp cột và dùng Tab để di chuyển giữa các điều khiển.

## Chương 4 · Bootstrap 6

| Bài | Thử trên trình duyệt | Ảnh màn hình |
| --- | --- | --- |
| [25 · Khám phá Việt Nam](ex25/index.html) | Mở menu ở màn hình nhỏ. Lưới chuyển từ một sang ba cột ở 768 px. | [Xem bài 25](docs/screenshots/ex25.png) |
| [26 · Đăng ký CLB](ex26/index.html) | Nhập email sai, sửa lại, chọn kỹ năng và đăng ký. Bấm Nhập lại để ẩn kết quả. | [Xem bài 26](docs/screenshots/ex26.png) |
| [27 · Danh lam thắng cảnh](ex27/index.html) | Xem chi tiết từng địa danh, nhấn Esc để đóng rồi mở mục Chi phí dự kiến. | [Xem bài 27](docs/screenshots/ex27.png) |
| [28 · Khám phá điểm đến](ex28/index.html) | Chuyển ảnh bằng mũi tên hoặc chấm chỉ mục. Dùng phím trái, phải khi đang chọn tab. | [Xem bài 28](docs/screenshots/ex28.png) |
| [29 · Bảng kết quả học tập](ex29/index.html) | Chọn trang 1, 2, 3 hoặc Trước, Sau. Cuộn ngang trong bảng ở màn hình nhỏ. | [Xem bài 29](docs/screenshots/ex29.png) |
| [30 · Quản trị học phần](ex30/index.html) | Xem bốn chỉ số, tiến độ từng chương và thử thêm bài tập. | [Xem bài 30](docs/screenshots/ex30.png) |

Bài 26 hiển thị kết quả ngay trên máy. Bài 29 minh họa trạng thái phân trang với năm dòng dữ liệu mẫu của đề. Bài 30 giữ bài tập mới trong phiên xem hiện tại, tải lại trang sẽ trở về dữ liệu mẫu.

![Giao diện bài 25 với ba thẻ địa danh](docs/screenshots/ex25.png)

## Cấu trúc mã nguồn

- Mỗi bài nằm trong thư mục riêng từ `ex01/` đến `ex30/`.
- Mỗi trang của chương 4 nạp CSS của Bootstrap trước `css/style.css` và nạp JavaScript của Bootstrap dưới dạng module.
- Bài 25, 27 và 28 có thư mục `images/` riêng, dùng ảnh của bộ học liệu du lịch theo đúng thứ tự từng đề.
- Bài 26 đặt mã kiểm tra dữ liệu ở `js/script.js`. Các tương tác ngắn khác nằm trong module của trang tương ứng.

## Kiểm tra bài 25–30

Chạy từ thư mục gốc với Node.js 18 trở lên.

```sh
npm test
```

Bộ kiểm tra đối chiếu tên tệp, chữ hoa và chữ thường, thứ tự ảnh, đường dẫn CSS, phiên bản Bootstrap, mã định danh của các thành phần và cú pháp JavaScript.
Khi kiểm tra thành công, mỗi bài in một dòng từ `ex25 OK` đến `ex30 OK`.

## Bài 01–24

| Chương 1 · HTML5 | Chương 2 · JavaScript | Chương 3 · CSS3 |
| --- | --- | --- |
| [01 · Thơ Bốn mùa](ex01/index.html) | [12 · Lịch tờ](ex12/index.html) | [18 · Bông điên điển](ex18/index.html) |
| [02 · Hành trình Trung Hoa](ex02/index.html) | [13 · Đồng hồ số](ex13/index.html) | [19 · Mũi Né](ex19/index.html) |
| [03 · Vịnh Hạ Long](ex03/index.html) | [14 · Sáu kỳ quan](ex14/index.html) | [20 · Bộ lọc ảnh](ex20/index.html) |
| [04 · Đà Nẵng](ex04/index.html) | [15 · Máy tính](ex15/index.html) | [21 · Bố cục Grid](ex21/index.html) |
| [05 · Hoa tươi Nhân Ái](ex05/index.html) | [16 · Việc cần làm](ex16/index.html) | [22 · Sáng và tối](ex22/index.html) |
| [06 · Món ngon Hà Nội](ex06/index.html) | [17 · Kiểm tra biểu mẫu](ex17/index.html) | [23 · Hover Zoom](ex23/index.html) |
| [07 · Double Rich](ex07/index.html) |  | [24 · Bảng giá](ex24/index.html) |
| [08 · Cổng thông tin](ex08/index.html) |  |  |
| [09 · CV cá nhân](ex09/index.html) |  |  |
| [10 · Liên hệ](ex10/index.html) |  |  |
| [11 · Thư viện ảnh](ex11/index.html) |  |  |
