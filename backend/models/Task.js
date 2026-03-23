const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'กรุณากรอกชื่องาน'],
      trim: true,
      maxlength: [100, 'ชื่องานต้องไม่เกิน 100 ตัวอักษร'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'รายละเอียดต้องไม่เกิน 500 ตัวอักษร'],
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: ['todo', 'in-progress', 'done'],
        message: 'สถานะต้องเป็น todo, in-progress หรือ done',
      },
      default: 'todo',
    },
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'ความสำคัญต้องเป็น low, medium หรือ high',
      },
      default: 'medium',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries by user
taskSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Task', taskSchema);
