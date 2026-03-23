# 📋 SE NPRU TaskFlow Mini

ระบบจัดการงานส่วนบุคคล (Personal Task Management System) พัฒนาด้วย React + Express + MongoDB

---

## 🗂️ โครงสร้างโปรเจกต์

```
TaskFlow/
├── backend/        # Express.js REST API
└── frontend/       # React (Vite) Web App
```

---

## 🛠️ เทคโนโลยีที่ใช้

| ฝั่ง | เทคโนโลยี |
|------|-----------|
| **Backend** | Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs |
| **Frontend** | React 19, Vite, Zustand, Axios, React Router, react-hot-toast, SweetAlert2 |

---

## ✅ ข้อกำหนดเบื้องต้น (Prerequisites)

- [Node.js](https://nodejs.org/) v18 ขึ้นไป
- npm v9 ขึ้นไป
- บัญชี [MongoDB Atlas](https://www.mongodb.com/atlas) หรือ MongoDB ที่ติดตั้งบนเครื่อง

---

## 🚀 วิธีการติดตั้งและรันระบบ

### 1️⃣ Clone หรือเปิด Project

```bash
# เปิดไปที่โฟลเดอร์หลักของโปรเจกต์
cd d:/TaskFlow
```

---

### 2️⃣ ตั้งค่า Backend

```bash
# เข้าไปยังโฟลเดอร์ backend
cd backend

# ติดตั้ง dependencies
npm install
```

#### สร้างไฟล์ `.env` ในโฟลเดอร์ `backend/`

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

> ⚠️ **หมายเหตุ:** เปลี่ยน `MONGO_URI` ให้ตรงกับ Connection String ของคุณ  
> และตั้ง `JWT_SECRET` เป็นค่าที่ซับซ้อนและเป็นความลับ

#### รัน Backend Server

```bash
# โหมด Development (รีสตาร์ทอัตโนมัติเมื่อแก้ไขไฟล์)
npm run dev

# โหมด Production
npm start
```

Backend จะรันที่ `http://localhost:5000`

---

### 3️⃣ ตั้งค่า Frontend

```bash
# เปิด Terminal ใหม่ แล้วเข้าไปยัง frontend
cd frontend

# ติดตั้ง dependencies
npm install
```

#### สร้างไฟล์ `.env` ในโฟลเดอร์ `frontend/`

```env
VITE_API_URL=http://localhost:5000/api
```

> ℹ️ เมื่อ Deploy ให้เปลี่ยน `VITE_API_URL` เป็น URL ของ Backend ที่ Deploy แล้ว

#### รัน Frontend Dev Server

```bash
npm run dev
```

Frontend จะรันที่ `http://localhost:5173`

---

## 🌐 API Endpoints

### Authentication

| Method | Endpoint | คำอธิบาย | Auth |
|--------|----------|-----------|------|
| `POST` | `/api/auth/register` | สมัครสมาชิก | ❌ |
| `POST` | `/api/auth/login` | เข้าสู่ระบบ | ❌ |
| `GET` | `/api/auth/me` | ดูข้อมูลผู้ใช้ปัจจุบัน | ✅ |

### Tasks

| Method | Endpoint | คำอธิบาย | Auth |
|--------|----------|-----------|------|
| `GET` | `/api/tasks` | ดึงงานทั้งหมดของผู้ใช้ | ✅ |
| `POST` | `/api/tasks` | สร้างงานใหม่ | ✅ |
| `PUT` | `/api/tasks/:id` | แก้ไขงาน | ✅ |
| `DELETE` | `/api/tasks/:id` | ลบงาน | ✅ |

---

## 📱 ฟีเจอร์ของระบบ

- 🔐 **Authentication** — สมัครสมาชิก / เข้าสู่ระบบ ด้วย JWT
- 📋 **Kanban Board** — จัดการงานแบบ 3 คอลัมน์: ยังไม่เริ่ม / กำลังทำ / เสร็จแล้ว
- ➕ **CRUD Tasks** — สร้าง แก้ไข ลบงาน พร้อมกำหนดความสำคัญ (สูง/ปานกลาง/ต่ำ)
- 🔔 **Toast Notifications** — แจ้งเตือนสำเร็จ/ผิดพลาด ด้วย react-hot-toast
- ⚠️ **Delete Confirmation** — ยืนยันก่อนลบด้วย SweetAlert2
- 📦 **Global State** — ใช้ Zustand จัดการ state ทั้งระบบ

---

## 🏗️ โครงสร้าง Backend

```
backend/
├── config/
│   └── db.js               # การเชื่อมต่อ MongoDB
├── controllers/
│   ├── authController.js   # ลอจิกการ Auth
│   └── taskController.js   # ลอจิก CRUD Task
├── middleware/
│   ├── auth.js             # JWT Middleware
│   └── errorHandler.js     # Error Handler
├── models/
│   ├── User.js             # User Schema
│   └── Task.js             # Task Schema
├── routes/
│   ├── authRoutes.js       # เส้นทาง Auth
│   └── taskRoutes.js       # เส้นทาง Task
├── .env                    # Environment Variables
└── server.js               # Entry Point
```

## 🏗️ โครงสร้าง Frontend

```
frontend/
├── src/
│   ├── api/
│   │   └── axios.js            # Axios instance + interceptors
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation Bar
│   │   ├── ProtectedRoute.jsx  # Guard สำหรับหน้าที่ต้อง Login
│   │   ├── TaskCard.jsx        # การ์ดแสดงงาน
│   │   └── TaskForm.jsx        # Form สร้าง/แก้ไขงาน
│   ├── pages/
│   │   ├── LoginPage.jsx       # หน้าเข้าสู่ระบบ
│   │   ├── RegisterPage.jsx    # หน้าสมัครสมาชิก
│   │   ├── DashboardPage.jsx   # หน้า Kanban Board
│   │   └── TaskDetailPage.jsx  # หน้ารายละเอียดงาน
│   ├── store/
│   │   ├── authStore.js        # Zustand: Auth State
│   │   └── taskStore.js        # Zustand: Task State
│   ├── App.jsx                 # Router หลัก
│   └── index.css               # Global Styles
├── .env                        # Environment Variables
└── vite.config.js
```

---

## ☁️ การ Deploy

### Backend → Render

1. Push โค้ดขึ้น GitHub
2. สร้าง Web Service บน [Render](https://render.com)
3. กำหนด Environment Variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
4. Build Command: (ว่าง)
5. Start Command: `npm start`

### Frontend → Vercel

1. Push โค้ดขึ้น GitHub
2. Import โปรเจกต์บน [Vercel](https://vercel.com)
3. กำหนด Root Directory เป็น `frontend`
4. กำหนด Environment Variable:
   - `VITE_API_URL=https://<your-backend>.onrender.com/api`

---

## 👨‍💻 ผู้พัฒนา

- **ระบบ:** SE NPRU TaskFlow Mini  
- **วัตถุประสงค์:** แบบฝึกหัดวิชา Software Engineering — NPRU
