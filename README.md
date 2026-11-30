# Học lý thuyết lái xe hạng B – 600 câu, mô hình 3D (giao diện glass)

Ứng dụng web một tệp (`index.html`, ~14 MB) – mở trực tiếp bằng trình duyệt, chạy được trên PC, iOS, Android.

## Xây dựng lại
Yêu cầu: Node.js 18+, Python 3.
1. Giải nén `assets/img.zip` và `assets/signs.zip` vào thư mục này (tạo ra `img/`, `signs/`, `signs2/`, `signs3/`, `signs4/`).
2. `npm install`   (cài esbuild + three)
3. `python3 gen50.py`   (tạo `src/data50.js` và `imgs.js` từ `data/questions600.json` + `img/`)
4. `bash build.sh`   (gộp `src/main.js` + `template.html` + `imgs.js` thành `index.html`)

## Cấu trúc
- `template.html` – CSS glass + khung giao diện (rail PC, tab bar mobile, ngăn kéo danh sách câu).
- `src/main.js` – giao diện, bộ đề thi thử, sổ tay, thống kê, engine 3D dùng chung.
- `src/sc_*.js`, `kit.js`, `env_*.js` – cảnh 3D theo từng câu (`SCENES[n]`); `sc_p.js` là cảnh 501–600 (+ khung "xe của bạn").
- `data/questions*.json` – ngân hàng câu hỏi; `x2…x12.py` – lời giải/mẹo/điểm quan sát từng đợt 50 câu.
- `fulltest.py` (kiểm tra toàn bộ 600 câu bằng Playwright), `shots2.py`/`shots3.py` (chụp giao diện).

## Quy ước
- Tiến độ lưu ở `localStorage` khóa `gplx3d_v2`.
- Đề thi thử: 30 câu / 20 phút / đạt ≥ 27, sai câu điểm liệt = trượt (hãy đối chiếu quy định mới nhất).
- Đáp án, mẹo, giải thích và nhãn trong cảnh 3D chỉ hiện sau khi chọn đáp án (ở chế độ thi thì chỉ hiện sau khi nộp bài).

## Lưu ý
- Các tệp kiểm thử (`fulltest.py`, `shots*.py`, `shot.py`, `allshots.py`, `lbl.py`) viết cho môi trường Linux: đổi `file:///home/claude/b50/index.html` và `/usr/bin/google-chrome` theo máy của bạn (cần `pip install playwright`). Không cần chúng để build.
- `signs*.zip` chỉ là ảnh nguồn để cắt biển báo (`cropsigns*.py`, `gen_sign*.py`); biển đã được sinh sẵn trong `src/signdata.js`.
