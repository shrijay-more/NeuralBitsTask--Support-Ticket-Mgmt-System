import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const response = await API.get(`/tickets/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = response.data.ticket || response.data;

        setTicket(data);
        setTitle(data.title);
        setDescription(data.description);
        setPriority(data.priority);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to fetch ticket details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const response = await API.put(
        `/tickets/${id}`,
        {
          title,
          description,
          priority,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      const updatedTicket = response.data.ticket || response.data;

      setTicket(updatedTicket);
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update ticket.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?",
    );

    if (!confirmed) return;

    try {
      await API.delete(`/tickets/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      alert("Ticket deleted successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete ticket.");
    }
  };

  if (loading) return <p>Loading ticket details...</p>;

  if (error && !ticket) return <p className="error-message">{error}</p>;

  if (!ticket) return <p>Ticket not found.</p>;

  return (
    <div className="dashboard-content">
      <button className="back-button" onClick={() => navigate("/dashboard")}>
        ← Back to Dashboard
      </button>

      <div className="ticket-details-card">
        {isEditing ? (
          <>
            <h2>Edit Ticket</h2>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleUpdate} className="ticket-form">
              <div className="form-group">
                <label>Ticket Title</label>
                <input
                  type="text"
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
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                className="back-button"
                onClick={() => {
                  setTitle(ticket.title);
                  setDescription(ticket.description);
                  setPriority(ticket.priority);
                  setError("");
                  setIsEditing(false);
                }}
              >
                Cancel
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="ticket-card-header">
              <h2>{ticket.title}</h2>

              <span
                className={`status-badge ${ticket.status?.toLowerCase().replace(/\s+/g, "-")}`}
              >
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

            {ticket.status === "Open" && (
              <div className="ticket-actions">
                <button
                  className="submit-ticket-button"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Ticket
                </button>

                <button className="delete-ticket-button" onClick={handleDelete}>
                  Delete Ticket
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default TicketDetails;
