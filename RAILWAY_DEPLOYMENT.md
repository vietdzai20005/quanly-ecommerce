# 🚀 Railway Deployment Guide

## Bước 1: Deploy Backend Service

1. Vào https://railway.app (đăng nhập GitHub)
2. Chọn project `quanly-ecommerce`
3. Nhấp **New** → **Service** → **GitHub Repo**
4. Chọn `quanly-ecommerce` repo
5. Railway sẽ auto-detect Node.js
6. Nhấp **Deploy** và chờ hoàn tất (5-10 phút)

---

## Bước 2: Cấu hình Environment Variables cho Backend

Sau khi backend deploy xong:

1. Nhấp vào **service backend** trong dashboard
2. Vào tab **Variables**
3. Thêm các biến này **CHÍNH XÁC NHƯ SAU**:

### Environment Variables

| Key | Value | Ghi chú |
|-----|-------|--------|
| `PORT` | `8000` | Port chạy backend |
| `NODE_ENV` | `production` | Môi trường production |
| `DB_HOST` | `${{Postgres.PGHOST}}` | Auto-fill từ Postgres |
| `DB_PORT` | `${{Postgres.PGPORT}}` | Auto-fill từ Postgres |
| `DB_USER` | `${{Postgres.PGUSER}}` | Auto-fill từ Postgres |
| `DB_PASSWORD` | `${{Postgres.PGPASSWORD}}` | Auto-fill từ Postgres |
| `DB_NAME` | `railway` | Tên database (mặc định Railway) |
| `CORS_ORIGIN` | `https://quanly-ecommerce.vercelapp.com` | Vercel frontend URL |
| `DUMMY_JSON_BASE_URL` | `https://dummyjson.com` | External API |

---

## Bước 3: Tạo Database Schema

1. Nhấp vào service **Postgres-EawF** 
2. Vào tab **Data** hoặc **Logs**
3. Tìm **PostgreSQL connection string** (copy nó)
4. Hoặc dùng **pgAdmin** locally:
   - Kết nối qua connection string
   - Chạy SQL từ file `schema.sql`
   - (Optional) Chạy `seed.sql` để có dữ liệu mẫu

### Cách chạy SQL trên Railway Query Editor:
1. Vào PostgreSQL service → **Data**
2. Nhấp **Query**
3. Copy toàn bộ nội dung từ `schema.sql`
4. Paste vào query editor
5. Nhấp **Execute** (run)

---

## Bước 4: Lấy Backend URL

1. Vào service backend
2. Vào tab **Deployments** hoặc **Settings**
3. Tìm **URL** (ví dụ: `https://quanly-backend-prod.railway.app`)
4. Copy URL này

---

## Bước 5: Update Frontend (Vercel) API URL

1. Vào https://vercel.com
2. Chọn project `quanly-ecommerce`
3. **Settings** → **Environment Variables**
4. Thêm/cập nhật biến:
   - **Key**: `VITE_API_BASE_URL`
   - **Value**: `https://[BACKEND-URL]/api` (thay [BACKEND-URL] bằng URL từ bước 4)
5. Vercel tự động rebuild

---

## Troubleshooting

### Backend vẫn lỗi hết
- Kiểm tra logs: Railway dashboard → service → **Logs** tab
- Xem error message cụ thể

### Database không connect
- Kiểm tra DB_PASSWORD, DB_USER có dấu đặc biệt không
- Dùng PgAdmin locally để test connection string

### Frontend API call 404
- Kiểm tra CORS_ORIGIN đúng chưa
- Kiểm tra API URL có `/api` suffix không
