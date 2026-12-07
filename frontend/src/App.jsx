import "./App.css";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import UserDashboard from "./pages/UserDashboard.jsx";
import TicketDetails from "./pages/TicketDetails.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/dashboard" element={<UserDashboard />}></Route>
        <Route path="/tickets/:id" element={<TicketDetails />}></Route>
        <Route path="/admin" element={<AdminDashboard/>}></Route>
        <Route path="*" element={<Navigate to="/" />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
