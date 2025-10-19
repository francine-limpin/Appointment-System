import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import About from "./navigation/about";
import Home from "./Home";
import SignUp from "./navigation/signUp";
import ForgotPass from "./navigation/forgotpass";
import Services from "./navigation/services";
import Contact from "./navigation/contactUs";
import Dashboard from "./components/Dashboard";
import AdminDashboard from "./components/Admin-dashboard";
import Documents from "./components/admin-dashboard-documents";
import Login from "./navigation/login";
import AdminRoute from "./auth/AdminRoute";
import TopNav from "./components/TopNav";


function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          {/* Header */}
          <header className="headtext">
            <img className="logo" src="/logo.png" alt="Sun Valley Health Center" />
            <h1 className="headtext1">Sun Valley Mega Health Center</h1>
          </header>

          {/* Navigation Bar */}
          <TopNav />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contactUs" element={<Contact />} />
            <Route path="/signUp" element={<SignUp />} />
            <Route path="/forgotPass" element={<ForgotPass />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/admin-dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin-dashboard-documents" element={<AdminRoute><Documents /></AdminRoute>} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>

      {/* Footer */}
      <footer className="textfooter">
        © 2025 Sun Valley Mega Health Center Website. All rights reserved.
      </footer>
    </>
  );
}

export default App;
