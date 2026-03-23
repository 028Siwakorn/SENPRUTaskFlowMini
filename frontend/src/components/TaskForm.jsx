import { useState, useEffect } from 'react';
import './TaskForm.css';

const TaskForm = ({ task, defaultStatus, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: defaultStatus || 'todo',
    priority: 'medium',
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'todo',
        priority: task.priority || 'medium',
      });
    } else if (defaultStatus) {
      setFormData((prev) => ({ ...prev, status: defaultStatus }));
    }
  }, [task, defaultStatus]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">
          {task ? 'แก้ไขงาน' : 'สร้างงานใหม่'}
        </h2>

        <form onSubmit={handleSubmit} id="task-form">
          <div className="form-group">
            <label htmlFor="title">ชื่องาน *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="เช่น ออกแบบหน้า Login"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">รายละเอียด</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="รายละเอียดเพิ่มเติม..."
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">สถานะ</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="todo">ยังไม่เริ่ม</option>
                <option value="in-progress">กำลังทำ</option>
                <option value="done">เสร็จแล้ว</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="priority">ความสำคัญ</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="low">ต่ำ</option>
                <option value="medium">ปานกลาง</option>
                <option value="high">สูง</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              ยกเลิก
            </button>
            <button type="submit" className="btn btn-primary">
              {task ? 'บันทึก' : 'สร้างงาน'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
