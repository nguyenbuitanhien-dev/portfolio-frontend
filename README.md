# 💜 Modern Purple Portfolio - Frontend

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![CSS3](https://img.shields.io/badge/CSS3-Vanilla-purple?style=for-the-badge&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Docker](https://img.shields.io/badge/Docker-Supported-blue?style=for-the-badge&logo=docker)](https://www.docker.com/)

Giao diện người dùng (Frontend) cho dự án Portfolio cá nhân, được thiết kế theo phong cách tối giản, hiện đại với chủ đề tối (Dark Theme), hiệu ứng chuyển động mượt mà và Glassmorphism (hiệu ứng kính mờ) cao cấp.

---

## ✨ Tính Năng Nổi Bật

- 🎨 **Rich Aesthetics & Theme**: Chủ đề tối với gam màu Tím huyền ảo (`#8b5cf6`), font chữ Outfit và Inter hiện đại.
- 📐 **Responsive Design**: Tự động tối ưu hóa hiển thị trên mọi kích thước màn hình (Desktop, Tablet, Mobile).
- 🧩 **Glassmorphic Cards**: Thẻ thông tin hiệu ứng kính mờ đẹp mắt tích hợp đổ bóng phát sáng mượt mà khi hover.
- 🛡️ **Admin Dashboard**: Trang quản trị bảo mật dành riêng cho admin để quản lý nội dung portfolio trực tiếp.
- ⚡ **WebSocket Integration**: Kết nối thời gian thực với backend thông qua Socket để nhận cập nhật tức thì.

---

## 🛠️ Công Nghệ Sử Dụng

- **Framework**: Next.js 15 (App Router, React Server Components)
- **Language**: TypeScript
- **Styling**: Vanilla CSS (tự thiết kế class hệ thống linh hoạt)
- **Icons**: Lucide React
- **API Client**: Axios

---

## 🚀 Hướng Dẫn Cài Đặt và Chạy Dự Án

### 📋 Yêu Cầu Hệ Thống
- [Node.js](https://nodejs.org/) (Phiên bản khuyến nghị: v18 trở lên)
- [npm](https://www.npmjs.com/) hoặc Yarn
- (Tùy chọn) [Docker](https://www.docker.com/)

---

### 💻 Chạy Local (Không dùng Docker)

#### 1. Tải các dependencies
Di chuyển vào thư mục dự án và cài đặt các thư viện cần thiết:
```bash
npm install
```

#### 2. Cấu hình môi trường
Sao chép file `.env.example` thành `.env`:
```bash
cp .env.example .env
```
Mở file `.env` và cấu hình các biến môi trường nếu cần thiết:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api  # Địa chỉ URL gọi API backend
NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws      # Địa chỉ WebSocket của backend
```

#### 3. Chạy chế độ Development
```bash
npm run dev
```
Ứng dụng sẽ chạy tại địa chỉ: [http://localhost:3000](http://localhost:3000)

#### 4. Build sản phẩm (Production)
Để tối ưu hóa mã nguồn và chạy ứng dụng ở hiệu năng cao nhất:
```bash
npm run build
npm start
```

---

### 🐳 Chạy Bằng Docker (Khuyến nghị cho production/deploy)

Dự án đã tích hợp sẵn Dockerfile và cấu hình docker-compose để chạy môi trường đóng gói một cách nhanh chóng.

#### 1. Khởi động Container
Chạy lệnh sau tại thư mục chứa file `docker-compose.yml`:
```bash
docker compose up --build -d
```

#### 2. Dừng Container
```bash
docker compose down
```

---

## 📁 Cấu Trúc Thư Mục Chính

```text
portfolio-frontend/
├── src/
│   ├── app/                # Next.js App Router (Layouts & Pages)
│   │   ├── admin/          # Quản trị viên điều khiển
│   │   ├── globals.css     # Định nghĩa System CSS Design tokens
│   │   ├── layout.tsx      # Bố cục chính trang web
│   │   └── page.tsx        # Trang chủ Portfolio chính
│   ├── components/         # Các Component tái sử dụng
│   ├── lib/                # Cấu hình API client (Axios, WebSocket)
│   └── types/              # Định nghĩa Typescript Interfaces
├── public/                 # Các file tĩnh (Ảnh, Logo, Icons)
├── docker-compose.yml      # Cấu hình khởi chạy docker
├── Dockerfile              # Dockerfile đóng gói NextJS
└── package.json            # Các thư viện và script chạy
```
