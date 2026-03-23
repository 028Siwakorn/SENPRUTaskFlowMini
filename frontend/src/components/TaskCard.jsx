import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useTaskStore from '../store/taskStore';
import { FiEdit2, FiTrash2, FiClock, FiFlag } from 'react-icons/fi';
import './TaskCard.css';

const statusLabels = {
  todo: 'ยังไม่เริ่ม',
  'in-progress': 'กำลังทำ',
  done: 'เสร็จแล้ว',
};

const priorityLabels = {
  low: 'ต่ำ',
  medium: 'ปานกลาง',
  high: 'สูง',
};

const TaskCard = ({ task, onEdit }) => {
  const navigate = useNavigate();
  const { deleteTask, updateTask } = useTaskStore();

  const handleDelete = async (e) => {
    e.stopPropagation();
    Swal.fire({
      title: 'ลบงานนี้?',
      text: 'คุณจะไม่สามารถกู้คืนงานนี้ได้อีก!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'ใช่, ลบเลย!',
      cancelButtonText: 'ยกเลิก',
      background: '#ffffff',
      color: '#1e293b',
      iconColor: '#f97316'
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteTask(task._id);
      }
    });
  };

  const handleStatusChange = async (e) => {
    e.stopPropagation();
    const newStatus = e.target.value;
    await updateTask(task._id, { status: newStatus });
  };

  const handleCardClick = () => {
    navigate(`/tasks/${task._id}`);
  };

  return (
    <div
      className={`task-card task-card--${task.priority}`}
      onClick={handleCardClick}
      id={`task-card-${task._id}`}
    >
      <div className="task-card-header">
        <h3 className="task-card-title">{task.title}</h3>
        <div className="task-card-actions">
          <button
            className="btn-icon btn-edit"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
            title="แก้ไข"
          >
            <FiEdit2 />
          </button>
          <button
            className="btn-icon btn-delete"
            onClick={handleDelete}
            title="ลบ"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-card-desc">{task.description}</p>
      )}

      <div className="task-card-footer">
        <div className="task-card-meta">
          <span className={`badge badge--${task.priority}`}>
            <FiFlag />
            {priorityLabels[task.priority]}
          </span>
          <span className="task-card-date">
            <FiClock />
            {new Date(task.createdAt).toLocaleDateString('th-TH')}
          </span>
        </div>
        <select
          className={`status-select status-select--${task.status}`}
          value={task.status}
          onChange={handleStatusChange}
          onClick={(e) => e.stopPropagation()}
        >
          <option value="todo">{statusLabels.todo}</option>
          <option value="in-progress">{statusLabels['in-progress']}</option>
          <option value="done">{statusLabels.done}</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
