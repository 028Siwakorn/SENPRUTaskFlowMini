const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  register,
  login,
  getMe,
  registerValidation,
  loginValidation,
} = require('../controllers/authController');

// POST /auth/register - สมัครสมาชิก
router.post('/register', registerValidation, register);

// POST /auth/login - เข้าสู่ระบบ
router.post('/login', loginValidation, login);

// GET /auth/me - ดึงข้อมูลผู้ใช้ที่ล็อกอิน
router.get('/me', protect, getMe);

module.exports = router;
