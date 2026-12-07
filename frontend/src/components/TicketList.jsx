import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import './TicketList.css'

function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await API.get("/tickets", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        setTickets(response.data.tickets || response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to fetch tickets.");
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  if (loading) {
    return <p>Loading tickets...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="ticket-list">
      {tickets.length === 0 ? (
        <div className="empty-state">
          <h3>No tickets yet</h3>
          <p>You haven't created any support tickets.</p>
        </div>
      ) : (
        <div className="ticket-grid">
          {tickets.map((ticket) => (
            <div
              className="ticket-card"
              key={ticket._id}
              onClick={() => navigate(`/tickets/${ticket._id}`)}
              style={{ cursor: "pointer" }}
            >
              <div className="ticket-card-header">
                <h3>{ticket.title}</h3>
                <span
                  className={`status-badge ${ticket.status?.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {ticket.status}
                </span>
              </div>

              <p className="ticket-description">{ticket.description}</p>

              <div className="ticket-details">
                <span>
                  Priority: <strong>{ticket.priority}</strong>
                </span>

                <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TicketList;
