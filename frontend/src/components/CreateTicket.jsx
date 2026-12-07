import { useState } from 'react';
import API from '../services/api';
import './CreateTicket.css'

function CreateTicket({ onTicketCreated }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await API.post('/tickets', {
                title,
                description,
                priority
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            setTitle('');
            setDescription('');
            setPriority('Medium');

            onTicketCreated();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to create ticket. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ticket-form-card">
            <h2>Create New Ticket</h2>
            <p className="section-subtitle">
                Describe your issue and submit a support request.
            </p>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit} className="ticket-form">
                <div className="form-group">
                    <label>Ticket Title</label>
                    <input
                        type="text"
                        placeholder="Enter ticket title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        minLength={3}
                        maxLength={100}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        placeholder="Describe your issue..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        minLength={10}
                        maxLength={2000}
                        rows={5}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Priority</label>
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="submit-ticket-button"
                    disabled={loading}
                >
                    {loading ? 'Submitting...' : 'Submit Ticket'}
                </button>
            </form>
        </div>
    );
}

export default CreateTicket;
