import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import './AdminTicketList.css'
import './TicketList.css'

function AdminTicketList() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const navigate = useNavigate();

  const fetchTickets = async (
    searchTerm = search,
    statusFilter = status,
    priorityFilter = priority,
  ) => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/tickets", {
        params: {
          search: searchTerm,
          status: statusFilter,
          priority: priorityFilter,
        },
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

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const response = await API.get("/admin/tickets", {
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

    loadTickets();
  }, []);

  const handleClear = () => {
    setSearch("");
    setStatus("");
    setPriority("");
    fetchTickets("", "", "");
  };

  return (
    <>
      <div className="admin-search">
        <input
          type="text"
          placeholder="Search tickets by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              fetchTickets(search, status, priority);
            }
          }}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <button
          onClick={() => fetchTickets(search, status, priority)}
          disabled={loading}
        >
          Apply
        </button>

        <button onClick={handleClear} disabled={loading}>
          Clear
        </button>
      </div>

      {loading ? (
        <p>Loading tickets...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : (
        <div className="ticket-grid">
          {tickets.length === 0 ? (
            <div className="empty-state">
              <h3>No tickets found</h3>
              <p>There are currently no support tickets.</p>
            </div>
          ) : (
            tickets.map((ticket) => (
              <div
                className="ticket-card"
                key={ticket._id}
                onClick={() => navigate(`/tickets/${ticket._id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="ticket-card-header">
                  <h3>{ticket.title}</h3>

                  <span
                    className={`status-badge ${ticket.status
                      ?.toLowerCase()
                      .replace(/\s+/g, "-")}`}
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

                <p className="ticket-owner">
                  Created by: {ticket.userId?.fullName || "Unknown User"}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </>
  );
}

export default AdminTicketList;
