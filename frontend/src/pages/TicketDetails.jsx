import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";
import "./TicketDetails.css"

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "Admin";

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [saving, setSaving] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        let data;

        if (isAdmin) {
          const response = await API.get("/admin/tickets", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          const tickets = response.data.tickets || response.data;
          data = tickets.find((item) => item._id === id);

          if (!data) {
            setError("Ticket not found.");
            return;
          }
        } else {
          const response = await API.get(`/tickets/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          data = response.data.ticket || response.data;
        }

        setTicket(data);
        setTitle(data.title);
        setDescription(data.description);
        setPriority(data.priority);
        setSelectedStatus(data.status);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to fetch ticket details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id, isAdmin, token]);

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
            Authorization: `Bearer ${token}`,
          },
        }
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
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/tickets/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Ticket deleted successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete ticket.");
    }
  };

  const handleStatusUpdate = async () => {
    if (selectedStatus === ticket.status) return;

    setUpdatingStatus(true);
    setError("");

    try {
      await API.patch(
        `/admin/tickets/${id}/status`,
        {
          status: selectedStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTicket((previousTicket) => ({
        ...previousTicket,
        status: selectedStatus,
      }));

      alert("Ticket status updated successfully!");
    } catch (err) {
      setSelectedStatus(ticket.status);
      setError(
        err.response?.data?.message || "Unable to update ticket status."
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) return <p>Loading ticket details...</p>;

  if (error && !ticket) {
    return (
      <div className="dashboard-content">
        <p className="error-message">{error}</p>
        <button
          className="back-button"
          onClick={() => navigate(isAdmin ? "/admin" : "/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!ticket) return <p>Ticket not found.</p>;

  return (
    <div className="dashboard-content">
      <button
        className="back-button"
        onClick={() => navigate(isAdmin ? "/admin" : "/dashboard")}
      >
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
                className={`status-badge ${ticket.status
                  ?.toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {ticket.status}
              </span>
            </div>

            {isAdmin && (
              <div className="detail-group">
                <label>Created By</label>
                <p>{ticket.userId?.fullName || "Unknown User"}</p>
              </div>
            )}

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

            {isAdmin ? (
              <div className="status-update">
                <label htmlFor="ticket-status">Update Status</label>

                <select
                  id="ticket-status"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  disabled={updatingStatus}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

                <button
                  className="update-status-button"
                  onClick={handleStatusUpdate}
                  disabled={
                    updatingStatus || selectedStatus === ticket.status
                  }
                >
                  {updatingStatus ? "Updating..." : "Update Status"}
                </button>
              </div>
            ) : (
              <div className="ticket-actions">
                {ticket.status === "Open" && (
                  <button
                    className="submit-ticket-button"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit Ticket
                  </button>
                )}

                {(ticket.status === "Open" ||
                  ticket.status === "Resolved") && (
                  <button
                    className="delete-ticket-button"
                    onClick={handleDelete}
                  >
                    Delete Ticket
                  </button>
                )}
              </div>
            )}

            {error && <p className="error-message">{error}</p>}
          </>
        )}
      </div>
    </div>
  );
}

export default TicketDetails;


