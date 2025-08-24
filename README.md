# EverGreen - Trang Web Công ty Công nghệ Xanh

Trang web giới thiệu về công ty EverGreen chuyên về các công nghệ xanh và dự án bền vững, được xây dựng bằng Next.js với thiết kế hiện đại và tone màu trắng xanh lá.

## 🚀 Tính năng

- **Thiết kế Responsive**: Tương thích với mọi thiết bị
- **Tone màu Xanh**: Sử dụng palette màu trắng xanh lá thân thiện môi trường
- **Navigation mượt mà**: Menu điều hướng với smooth scrolling
- **Form liên hệ**: Form liên hệ tương tác với validation
- **Component-based**: Kiến trúc component tái sử dụng
- **SEO tối ưu**: Meta tags và cấu trúc HTML semantic

## 🎨 Thiết kế

- **Màu chủ đạo**: EverGreen (xanh lá) và Mint (xanh mint)
- **Typography**: Font Inter cho khả năng đọc tốt
- **Layout**: Grid system linh hoạt với Tailwind CSS
- **Animation**: Hover effects và transitions mượt mà

## 🛠️ Công nghệ sử dụng

- **Next.js 14**: Framework React hiện đại
- **TypeScript**: Type safety và development experience tốt hơn
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **Responsive Design**: Mobile-first approach

## 📁 Cấu trúc dự án

```
evergreen-company/
├── app/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Projects.tsx
│   │   ├── Team.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Cài đặt và chạy

1. **Cài đặt dependencies**:
   ```bash
   npm install
   ```

2. **Chạy development server**:
   ```bash
   npm run dev
   ```

3. **Build production**:
   ```bash
   npm run build
   ```

4. **Chạy production server**:
   ```bash
   npm start
   ```

## 🌟 Các Section chính

### 1. Header
- Logo và navigation menu
- Responsive mobile menu
- CTA button "Bắt đầu dự án"

### 2. Hero
- Thông điệp chính về EverGreen
- Call-to-action buttons
- Thống kê ấn tượng
- Visual elements với tone màu xanh

### 3. About
- Giới thiệu về công ty
- 3 giá trị cốt lõi với icons
- Thống kê thành tựu

### 4. Services
- 6 dịch vụ chính của EverGreen
- Icons và mô tả chi tiết
- Grid layout responsive

### 5. Projects
- 4 dự án tiêu biểu
- Thống kê và metrics
- Visual design với gradient backgrounds

### 6. Team
- Giới thiệu đội ngũ chuyên gia
- Skills và expertise
- Call-to-action tuyển dụng

### 7. Contact
- Form liên hệ tương tác
- Thông tin liên hệ công ty
- Giờ làm việc

### 8. Footer
- Thông tin công ty
- Social media links
- Quick links và services
- Copyright và legal links

## 🎯 Tùy chỉnh

### Màu sắc
Có thể tùy chỉnh palette màu trong `tailwind.config.js`:
```javascript
colors: {
  'evergreen': {
    50: '#f0fdf4',
    100: '#dcfce7',
    // ... các cấp độ khác
  },
  'mint': {
    50: '#f0fdfa',
    100: '#ccfbf1',
    // ... các cấp độ khác
  }
}
```

### Nội dung
- Cập nhật thông tin công ty trong các component
- Thay đổi hình ảnh và icons
- Điều chỉnh text và messaging

## 📱 Responsive Design

- **Mobile**: Tối ưu cho màn hình nhỏ
- **Tablet**: Layout 2 cột cho tablet
- **Desktop**: Layout đầy đủ với grid system

## 🔧 Development

### Scripts có sẵn
- `npm run dev`: Development server
- `npm run build`: Build production
- `npm run start`: Start production server
- `npm run lint`: ESLint checking

### Hot Reload
Next.js hỗ trợ hot reload, thay đổi code sẽ tự động refresh browser.

## 📈 Performance

- **Code Splitting**: Tự động với Next.js
- **Image Optimization**: Built-in image optimization
- **CSS Optimization**: Tailwind CSS purging
- **Bundle Analysis**: Có thể sử dụng `@next/bundle-analyzer`

## 🌍 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist folder lên Netlify
```

### Traditional Hosting
```bash
npm run build
npm run start
```

## 🤝 Đóng góp

1. Fork dự án
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📄 License

Dự án này được phát hành dưới MIT License.

## 📞 Liên hệ

- **Email**: info@evergreen.com.vn
- **Website**: https://evergreen.com.vn
- **Địa chỉ**: 123 Đường Xanh, Quận 1, TP.HCM

---

**EverGreen** - Tương lai Xanh bắt đầu từ hôm nay! 🌱



