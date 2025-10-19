import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import About from "./navigation/about";
import Home from "./Home";
import SignUp from "./navigation/signUp";
import ForgotPass from "./navigation/forgotpass";
import Services from "./navigation/services";
import Contact from "./navigation/contactUs";
import Dashboard from "./components/Dashboard";
import AdminDashboard from "./components/Admin-dashboard";
import Documents from "./components/admin-dashboard-documents";


function App() {
  return (
    <>
      <BrowserRouter>
        {/* Header */}
        <header className="headtext">
          <img className="logo" src="/logo.png" alt="Sun Valley Health Center" />
          <h1 className="headtext1">Sun Valley Mega Health Center</h1>
        </header>

        {/* Navigation Bar */}
        <nav className="navbar">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/about">About</Link>
          <Link className="nav-link" to="/services">Services</Link>
          <Link className="nav-link" to="/contactUs">Contact</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contactUs" element={<Contact />} />
          <Route path="/signUp" element={<SignUp />} />
          <Route path="/forgotPass" element={<ForgotPass />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin-dashboard-documents" element={<Documents />} />
        </Routes>
      </BrowserRouter>

      {/* Footer */}
      <footer className="textfooter">
        © 2025 Sun Valley Mega Health Center Website. All rights reserved.
      </footer>
    </>
  );
}

export default App;
