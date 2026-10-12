import React, { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchCurrentUser } from "./redux/actions/userAction";
import AppShell from "./app/AppShell";
import { PageSkeleton } from "./app/PageSkeleton";

const Overview = lazy(() => import("./pages/overview/Overview"));
const Calls = lazy(() => import("./pages/calls/Calls"));
const Agents = lazy(() => import("./pages/agents/AgentsList"));
const NewAgent = lazy(() => import("./pages/agents/NewAgent"));
const AgentBuilder = lazy(() => import("./pages/agents/AgentBuilder"));
const Analytics = lazy(() => import("./pages/analytics/Analytics"));
const Templates = lazy(() => import("./pages/templates/Templates"));
const Integrations = lazy(() => import("./pages/integrations/Integrations"));
const Settings = lazy(() => import("./pages/settings/Settings"));
const Assistance = lazy(() => import("./pages/assistance/Assistance"));
const Unavailable = lazy(() => import("./pages/system/Unavailable"));
const NotFound = lazy(() => import("./pages/system/NotFound"));
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const SignupPage = lazy(() => import("./pages/auth/SignupPage"));

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.user);

  // Resume the session by asking the backend who's actually logged in —
  // never trust a cached profile, the token is only a ticket to re-ask.
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCurrentUser());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const app = (page) => (
    <PrivateRoute isLoggedIn={isAuthenticated}>
      <AppShell>{page}</AppShell>
    </PrivateRoute>
  );

  return (
    <Router>
      <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
        <Routes>
          <Route path="/" element={<Navigate to={isAuthenticated ? "/overview" : "/login"} replace />} />

          <Route path="/login" element={isAuthenticated ? <Navigate to="/overview" replace /> : <LoginPage />} />
          <Route path="/signup" element={isAuthenticated ? <Navigate to="/overview" replace /> : <SignupPage />} />

          <Route path="/overview" element={app(<Overview />)} />
          <Route path="/calls" element={app(<Calls />)} />
          <Route path="/calls/:callId" element={app(<Calls />)} />
          <Route path="/agents" element={app(<Agents />)} />
          <Route path="/agents/new" element={app(<NewAgent />)} />
          <Route path="/agents/:agentId" element={app(<AgentBuilder />)} />
          <Route path="/analytics" element={app(<Analytics />)} />
          <Route path="/templates" element={app(<Templates />)} />
          <Route path="/integrations" element={app(<Integrations />)} />
          <Route path="/settings" element={app(<Settings />)} />
          <Route path="/assistance" element={app(<Assistance />)} />
          <Route path="/appointments" element={app(<Unavailable feature="Appointments" />)} />

          {/* Legacy URLs */}
          <Route path="/dashboard" element={<Navigate to="/overview" replace />} />
          <Route path="/marketplace" element={<Navigate to="/templates" replace />} />
          <Route path="/revenue" element={<Navigate to="/analytics?tab=recovery" replace />} />
          <Route path="/reports" element={<Navigate to="/analytics?tab=exports" replace />} />

          <Route
            path="*"
            element={
              isAuthenticated ? (
                app(<NotFound />)
              ) : (
                <Suspense fallback={<PageSkeleton />}>
                  <NotFound standalone />
                </Suspense>
              )
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

// PrivateRoute wrapper to protect app routes
function PrivateRoute({ children, isLoggedIn }) {
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

export default App;
