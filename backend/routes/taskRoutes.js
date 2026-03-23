const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  taskValidation,
  taskUpdateValidation,
} = require('../controllers/taskController');

// All task routes are protected
router.use(protect);

// POST /tasks - สร้างงานใหม่
router.post('/', taskValidation, createTask);

// GET /tasks - ดึงรายการงานทั้งหมดของผู้ใช้
router.get('/', getTasks);

// GET /tasks/:id - ดึงรายละเอียดงาน
router.get('/:id', getTaskById);

// PUT /tasks/:id - อัปเดตงาน
router.put('/:id', taskUpdateValidation, updateTask);

// DELETE /tasks/:id - ลบงาน
router.delete('/:id', deleteTask);

module.exports = router;
