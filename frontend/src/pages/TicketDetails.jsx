
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import './Dashboard.css';

function TicketDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const response = await API.get(`/tickets/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                });

                setTicket(response.data.ticket || response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to fetch ticket details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTicket();
    }, [id]);

    if (loading) return <p>Loading ticket details...</p>;

    if (error) return <p className="error-message">{error}</p>;

    if (!ticket) return <p>Ticket not found.</p>;

    return (
        <div className="dashboard-content">
            <button
                className="back-button"
                onClick={() => navigate('/dashboard')}
            >
                ← Back to Dashboard
            </button>

            <div className="ticket-details-card">
                <div className="ticket-card-header">
                    <h2>{ticket.title}</h2>
                    <span className={`status-badge ${ticket.status?.toLowerCase().replace(/\s+/g, '-')}`}>
                        {ticket.status}
                    </span>
                </div>

                <div className="detail-group">
                    <label>Description</label>
                    <p>{ticket.description}</p>
                </div>

                <div className="detail-group">
                    <label>Priority</label>
                    <p>{ticket.priority}</p>
                </div>

                <div className="detail-group">
                    <label>Created On</label>
                    <p>{new Date(ticket.createdAt).toLocaleString()}</p>
                </div>

                <div className="detail-group">
                    <label>Last Updated</label>
                    <p>{new Date(ticket.updatedAt).toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
}

export default TicketDetails;
