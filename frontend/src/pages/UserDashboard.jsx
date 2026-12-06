import { useState } from "react";
import "./Dashboard.css";
import CreateTicket from "../components/CreateTicket.jsx";
import TicketList from "../components/TicketList.jsx";

function UserDashboard() {
  const [activeTab, setActiveTab] = useState("All Tickets");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2 className="brand">NeuralBits Task</h2>

        <nav>
          <button
            className={activeTab === "All Tickets" ? "active" : ""}
            onClick={() => setActiveTab("All Tickets")}
          >
            All Tickets
          </button>

          <button
            className={activeTab === "Create Ticket" ? "active" : ""}
            onClick={() => setActiveTab("Create Ticket")}
          >
            Create Ticket
          </button>
        </nav>

        <button
          className="logout-button"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, {user.fullName || "User"}!</p>
          </div>

          <div className="user-profile">{user.fullName || "User"}</div>
        </header>

        <section className="dashboard-content">
          {activeTab === "All Tickets" ? (
            <>
              <h2>My Tickets</h2>
              <p className="section-subtitle">
                View and manage your support tickets.
              </p>
              <TicketList/>
            </>
          ) : (
            <>
              <h2>Create New Ticket</h2>
              <p className="section-subtitle">Submit a new support request.</p>

              <CreateTicket
                onTicketCreated={() => setActiveTab("All Tickets")}
              />
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default UserDashboard;
