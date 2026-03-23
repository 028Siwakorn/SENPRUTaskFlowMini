import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useTaskStore from '../store/taskStore';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import {
  FiArrowLeft,
  FiEdit2,
  FiTrash2,
  FiClock,
  FiFlag,
  FiAlertCircle,
  FiLoader,
  FiCheckCircle,
  FiCircle,
  FiPlayCircle,
} from 'react-icons/fi';
import './TaskDetailPage.css';

const statusConfig = {
  todo: { label: 'ยังไม่เริ่ม', icon: <FiCircle />, color: '#94a3b8' },
  'in-progress': { label: 'กำลังทำ', icon: <FiPlayCircle />, color: '#f97316' },
  done: { label: 'เสร็จแล้ว', icon: <FiCheckCircle />, color: '#10b981' },
};

const priorityConfig = {
  low: { label: 'ต่ำ', color: '#10b981' },
  medium: { label: 'ปานกลาง', color: '#f59e0b' },
  high: { label: 'สูง', color: '#ef4444' },
};

const TaskDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTask, isLoading, error, fetchTaskById, updateTask, deleteTask, clearCurrentTask } =
    useTaskStore();
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    fetchTaskById(id);
    return () => clearCurrentTask();
  }, [id]);

  const handleUpdate = async (data) => {
    const success = await updateTask(id, data);
    if (success) {
      setShowEdit(false);
      fetchTaskById(id);
    }
  };

  const handleDelete = async () => {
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
        const success = await deleteTask(id);
        if (success) navigate('/dashboard');
      }
    });
  };

  if (isLoading && !currentTask) {
    return (
      <div className="dashboard">
        <Navbar />
        <div className="detail-loading">
          <FiLoader className="spinner" />
          <p>กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <Navbar />
        <div className="detail-error">
          <FiAlertCircle className="error-icon" />
          <p>{error}</p>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
            กลับหน้าหลัก
          </button>
        </div>
      </div>
    );
  }

  if (!currentTask) return null;

  const status = statusConfig[currentTask.status];
  const priority = priorityConfig[currentTask.priority];

  return (
    <div className="dashboard" id="task-detail-page">
      <Navbar />
      <main className="detail-main">
        <button
          className="btn-back"
          onClick={() => navigate('/dashboard')}
        >
          <FiArrowLeft /> กลับ
        </button>

        <div className="detail-card">
          <div className="detail-top">
            <div className="detail-badges">
              <span
                className="detail-status"
                style={{ color: status.color, borderColor: status.color + '40', background: status.color + '15' }}
              >
                {status.icon}
                {status.label}
              </span>
              <span
                className="detail-priority"
                style={{ color: priority.color, borderColor: priority.color + '40', background: priority.color + '15' }}
              >
                <FiFlag />
                ความสำคัญ: {priority.label}
              </span>
            </div>
            <div className="detail-actions">
              <button className="btn-icon btn-edit" onClick={() => setShowEdit(true)}>
                <FiEdit2 />
              </button>
              <button className="btn-icon btn-delete" onClick={handleDelete}>
                <FiTrash2 />
              </button>
            </div>
          </div>

          <h1 className="detail-title">{currentTask.title}</h1>

          {currentTask.description && (
            <div className="detail-section">
              <h3>รายละเอียด</h3>
              <p className="detail-description">{currentTask.description}</p>
            </div>
          )}

          <div className="detail-meta">
            <div className="meta-item">
              <FiClock />
              <span>
                สร้างเมื่อ:{' '}
                {new Date(currentTask.createdAt).toLocaleString('th-TH')}
              </span>
            </div>
            <div className="meta-item">
              <FiClock />
              <span>
                อัปเดตล่าสุด:{' '}
                {new Date(currentTask.updatedAt).toLocaleString('th-TH')}
              </span>
            </div>
          </div>
        </div>
      </main>

      {showEdit && (
        <TaskForm
          task={currentTask}
          onSubmit={handleUpdate}
          onCancel={() => setShowEdit(false)}
        />
      )}
    </div>
  );
};

export default TaskDetailPage;
