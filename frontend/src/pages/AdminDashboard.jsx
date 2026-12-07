import { useState } from 'react';
import './Dashboard.css';
import AdminTicketList from '../components/AdminTicketlist.jsx';

function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('All Tickets');

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    return (
        <div className="dashboard-container">

            <aside className="sidebar">
                <h2 className="brand">NeuralBits Task</h2>

                <p className="sidebar-label">ADMIN PANEL</p>

                <nav>
                    <button
                        className={activeTab === 'All Tickets' ? 'active' : ''}
                        onClick={() => setActiveTab('All Tickets')}
                    >
                        All Tickets
                    </button>
                </nav>

                <button
                    className="logout-button"
                    onClick={() => {
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        window.location.href = '/';
                    }}
                >
                    Logout
                </button>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h1>Admin Dashboard</h1>
                        <p>Manage and monitor all support tickets.</p>
                    </div>

                    <div className="user-profile">
                        {user.fullName || 'Administrator'}
                        <span className="admin-role">Admin</span>
                    </div>
                </header>

                <section className="dashboard-content">
                    {activeTab === 'All Tickets' && (
                        <>
                            <h2>All Support Tickets</h2>
                            <p className="section-subtitle">
                                View and manage tickets submitted by users.
                            </p>

                            <AdminTicketList/>
                        </>
                    )}
                </section>
            </main>

        </div>
    );
}

export default AdminDashboard;
