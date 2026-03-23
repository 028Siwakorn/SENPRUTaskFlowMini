import { useEffect, useState } from 'react';
import useTaskStore from '../store/taskStore';
import useAuthStore from '../store/authStore';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { FiPlus, FiInbox, FiAlertCircle, FiLoader, FiCircle, FiPlayCircle, FiCheckCircle } from 'react-icons/fi';
import './DashboardPage.css';

const columns = [
  {
    key: 'todo',
    label: 'ยังไม่เริ่ม',
    icon: <FiCircle />,
    colorClass: 'column--todo',
  },
  {
    key: 'in-progress',
    label: 'กำลังทำ',
    icon: <FiPlayCircle />,
    colorClass: 'column--progress',
  },
  {
    key: 'done',
    label: 'เสร็จแล้ว',
    icon: <FiCheckCircle />,
    colorClass: 'column--done',
  },
];

const DashboardPage = () => {
  const { tasks, isLoading, error, fetchTasks, createTask, updateTask, clearError } =
    useTaskStore();
  const { fetchMe } = useAuthStore();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [defaultStatus, setDefaultStatus] = useState('todo');

  useEffect(() => {
    fetchMe();
    fetchTasks();
  }, []);

  const handleCreate = async (data) => {
    const success = await createTask(data);
    if (success) setShowForm(false);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleUpdate = async (data) => {
    const success = await updateTask(editingTask._id, data);
    if (success) setEditingTask(null);
  };

  const handleAddToColumn = (status) => {
    setDefaultStatus(status);
    setShowForm(true);
  };

  const tasksByStatus = {
    todo: tasks.filter((t) => t.status === 'todo'),
    'in-progress': tasks.filter((t) => t.status === 'in-progress'),
    done: tasks.filter((t) => t.status === 'done'),
  };

  return (
    <div className="dashboard" id="dashboard-page">
      <Navbar />

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">งานของคุณ</h1>
            <p className="dashboard-subtitle">
              ทั้งหมด {tasks.length} งาน •{' '}
              เสร็จแล้ว {tasksByStatus.done.length} งาน
            </p>
          </div>
          <button
            className="btn btn-primary btn-add"
            onClick={() => { setDefaultStatus('todo'); setShowForm(true); }}
            id="btn-add-task"
          >
            <FiPlus />
            เพิ่มงาน
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-error dashboard-alert">
            <FiAlertCircle />
            <span>{error}</span>
            <button className="alert-close" onClick={clearError}>✕</button>
          </div>
        )}

        {/* Loading */}
        {isLoading && tasks.length === 0 && (
          <div className="dashboard-loading">
            <FiLoader className="spinner" />
            <p>กำลังโหลดข้อมูล...</p>
          </div>
        )}

        {/* Empty State (no tasks at all) */}
        {!isLoading && tasks.length === 0 && (
          <div className="dashboard-empty">
            <FiInbox className="empty-icon" />
            <h3>ยังไม่มีงาน</h3>
            <p>เริ่มสร้างงานแรกของคุณเลย!</p>
            <button
              className="btn btn-primary"
              onClick={() => { setDefaultStatus('todo'); setShowForm(true); }}
            >
              <FiPlus /> สร้างงานแรก
            </button>
          </div>
        )}

        {/* Kanban Board */}
        {tasks.length > 0 && (
          <div className="kanban-board">
            {columns.map((col) => (
              <div key={col.key} className={`kanban-column ${col.colorClass}`}>
                <div className="kanban-column-header">
                  <div className="kanban-column-title">
                    {col.icon}
                    <span>{col.label}</span>
                    <span className="kanban-count">{tasksByStatus[col.key].length}</span>
                  </div>
                  <button
                    className="kanban-add-btn"
                    onClick={() => handleAddToColumn(col.key)}
                    title={`เพิ่มงานใน "${col.label}"`}
                  >
                    <FiPlus />
                  </button>
                </div>

                <div className="kanban-cards">
                  {tasksByStatus[col.key].length === 0 ? (
                    <div className="kanban-empty">
                      <p>ไม่มีงาน</p>
                    </div>
                  ) : (
                    tasksByStatus[col.key].map((task) => (
                      <TaskCard key={task._id} task={task} onEdit={handleEdit} />
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Create Form Modal */}
      {showForm && (
        <TaskForm
          defaultStatus={defaultStatus}
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Edit Form Modal */}
      {editingTask && (
        <TaskForm
          task={editingTask}
          onSubmit={handleUpdate}
          onCancel={() => setEditingTask(null)}
        />
      )}
    </div>
  );
};

export default DashboardPage;
