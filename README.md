# AI Compliance Landing Page (clone Hickory)

Clone giao diện landing page “AI Compliance Landing Page for Banks & Fintech | Hickory” (tham chiếu Dribbble) bằng Next.js.

## Công nghệ

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Three.js / React Three Fiber / Drei (phục vụ phần 3D)
- Blender (script render asset 3D)

## Tính năng chính

- Giao diện landing page nhiều section: Hero, How it works (temple tour), Put AI to work, What Hickory does, Timeline, Programs, Exam panel, Footer.
- Nút chuyển ngôn ngữ **EN/VI** (dịch nội dung trên trang, cập nhật `lang` của trang).
- Phần “How it works” dùng ảnh 3D render từ Blender (`public/tour-*.png`, `public/layers-assembled.png`) để hiển thị các bước lắp/khám phá khối “temple”.

## Chạy local

Cài dependency:

```bash
npm install
```

Chạy dev:

```bash
npm run dev
```

Mở http://localhost:3000 (hoặc port bạn chọn, ví dụ `npm run dev -- --port 3100`).

Build production:

```bash
npm run build
npm run start
```

## Render lại asset 3D (Blender)

Script Blender nằm ở `blender/build_temple.py`. Chạy bằng Blender (headless):

```bash
blender -b --python blender/build_temple.py
```

Script sẽ render các ảnh vào `public/` (`tour-1..4.png`, `layers-assembled.png`, `temple-hero.png`, `layer-*.png`) và export model.

## Cấu trúc thư mục

- `src/app/` — layout, page, style global
- `src/components/` — các section/component UI
- `src/i18n.ts` — nội dung EN/VI
- `blender/` — script Blender
- `public/` — ảnh/model tĩnh
