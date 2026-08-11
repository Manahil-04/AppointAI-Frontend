import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Dashboard from "./pages/Dashboard/Dashboard";
import LoginPage from "./pages/LoginPage/LoginPage";
import SplashScreen from "./pages/SplashScreen/SplashScreen";
import Layout from "./components/Navigation/Layout/Layout";
import Calls from "./pages/Calls/Calls";
import CommingSoonScreen from "./pages/CommingSoon/CommingSoon";
import Agents from "./pages/Agents/Agents"
import Marketplace from "./pages/Marketplace/Marketplace"
import Reports from "./pages/Reports/Reports"
import Revenue from "./pages/Revenue/Revenue"

function App() {
  const { isAuthenticated } = useSelector((state) => state.user);
  
  return (
    <Router>
      <Routes>
        {/* Splash Screen as Home */}
        <Route path="/" element={<SplashScreen />} />

        {/* Login */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" />
            ) : (
              <LoginPage />
            )
          }
        />
        {/* Protected Dashboard */}
        <Route path="/dashboard" element={<PrivateRoute isLoggedIn={isAuthenticated}><Layout><Dashboard /></Layout></PrivateRoute>}/>
        <Route path="/calls" element={<PrivateRoute isLoggedIn={isAuthenticated}><Layout><Calls /></Layout></PrivateRoute>}/>
        <Route path="/agents" element={<PrivateRoute isLoggedIn={isAuthenticated}><Layout><Agents /></Layout></PrivateRoute>}/>
        <Route path="/marketplace" element={<PrivateRoute isLoggedIn={isAuthenticated}><Layout><Marketplace /></Layout></PrivateRoute>}/>
        <Route path="/appointments" element={<PrivateRoute isLoggedIn={isAuthenticated}><Layout><CommingSoonScreen /></Layout></PrivateRoute>}/>
        <Route path="/revenue" element={<PrivateRoute isLoggedIn={isAuthenticated}><Layout><Revenue /></Layout></PrivateRoute>}/>
        <Route path="/reports" element={<PrivateRoute isLoggedIn={isAuthenticated}><Layout><Reports /></Layout></PrivateRoute>}/>
      </Routes>
    </Router>
  );
}

// PrivateRoute wrapper to protect /dashboard
function PrivateRoute({ children, isLoggedIn }) {
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

export default App;
