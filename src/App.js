import { useState, useEffect } from 'react';
import { signup, login, getTasks, createTask, updateTask, deleteTask } from './api';
import './App.css';

function App() {
    const [page, setPage] = useState('login');
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [tasks, setTasks] = useState([]);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [newTask, setNewTask] = useState('');
    const [newDesc, setNewDesc] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (token) fetchTasks();
    }, [token]);

    const fetchTasks = async () => {
        try {
            const res = await getTasks();
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSignup = async () => {
        setLoading(true); setError('');
        try {
            await signup({ email, password });
            setError('✅ Account created! Please login.');
            setPage('login');
        } catch (err) {
            setError(err.response?.data?.detail || 'Signup failed');
        }
        setLoading(false);
    };

    const handleLogin = async () => {
        setLoading(true); setError('');
        try {
            const res = await login({ username: email, password });
            localStorage.setItem('token', res.data.access_token);
            setToken(res.data.access_token);
        } catch (err) {
            setError(err.response?.data?.detail || 'Login failed');
        }
        setLoading(false);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setTasks([]);
    };

    const handleAddTask = async () => {
        if (!newTask.trim()) return;
        setLoading(true);
        try {
            await createTask({ title: newTask, description: newDesc });
            setNewTask(''); setNewDesc('');
            fetchTasks();
        } catch (err) {
            setError('Failed to add task');
        }
        setLoading(false);
    };

    const handleToggle = async (task) => {
        try {
            await updateTask(task.id, { completed: !task.completed });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTask(id);
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    // DASHBOARD
    if (token) return (
        <div className="container">
            <div className="card dashboard">
                <div className="header">
                    <h1>🌈 My Tasks</h1>
                    <button className="btn-logout" onClick={handleLogout}>Logout</button>
                </div>

                <div className="add-task">
                    <input
                        placeholder="✨ Task title..."
                        value={newTask}
                        onChange={e => setNewTask(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleAddTask()}
                    />
                    <input
                        placeholder="📝 Description (optional)..."
                        value={newDesc}
                        onChange={e => setNewDesc(e.target.value)}
                    />
                    <button className="btn-add" onClick={handleAddTask} disabled={loading}>
                        {loading ? '...' : '+ Add Task'}
                    </button>
                </div>

                {error && <p className="error">{error}</p>}

                <div className="tasks">
                    {tasks.length === 0 && <p className="empty">No tasks yet! Add one above 🎉</p>}
                    {tasks.map(task => (
                        <div key={task.id} className={`task-card ${task.completed ? 'done' : ''}`}>
                            <div className="task-info">
                                <h3>{task.title}</h3>
                                {task.description && <p>{task.description}</p>}
                            </div>
                            <div className="task-actions">
                                <button
                                    className={`btn-toggle ${task.completed ? 'completed' : ''}`}
                                    onClick={() => handleToggle(task)}
                                >
                                    {task.completed ? '✅' : '⬜'}
                                </button>
                                <button className="btn-delete" onClick={() => handleDelete(task.id)}>🗑️</button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="stats">
                    <span>Total: {tasks.length}</span>
                    <span>Done: {tasks.filter(t => t.completed).length}</span>
                    <span>Pending: {tasks.filter(t => !t.completed).length}</span>
                </div>
            </div>
        </div>
    );

    // AUTH PAGE
    return (
        <div className="container">
            <div className="card auth">
                <h1>🌈 Task Manager</h1>
                <p className="subtitle">{page === 'login' ? 'Welcome back!' : 'Create your account'}</p>

                <input
                    placeholder="📧 Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    type="email"
                />
                <input
                    placeholder="🔒 Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    type="password"
                    onKeyDown={e => e.key === 'Enter' && (page === 'login' ? handleLogin() : handleSignup())}
                />

                {error && <p className="error">{error}</p>}

                <button
                    className="btn-main"
                    onClick={page === 'login' ? handleLogin : handleSignup}
                    disabled={loading}
                >
                    {loading ? 'Please wait...' : page === 'login' ? '🚀 Login' : '🎉 Sign Up'}
                </button>

                <p className="switch">
                    {page === 'login' ? "Don't have an account? " : 'Already have an account? '}
                    <span onClick={() => { setPage(page === 'login' ? 'signup' : 'login'); setError(''); }}>
                        {page === 'login' ? 'Sign Up' : 'Login'}
                    </span>
                </p>
            </div>
        </div>
    );
}

export default App;