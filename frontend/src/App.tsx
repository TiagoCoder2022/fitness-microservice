import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Discover from './pages/Discover';
import Profile from './pages/Profile';
import AddActivity from './pages/AddActivity';
import ActivityDetail from './pages/ActivityDetail';
import TopBar from './components/layout/TopBar';
import BottomNav from './components/layout/BottomNav';
import { useContext, useEffect } from 'react';
import { AuthContext } from 'react-oauth2-code-pkce';
import { setCredentials, logout } from './store/authSlice';
import { useAppDispatch } from './store/hooks';
import Activities from './pages/Activities';
import Sidebar from './components/layout/Sidebar';
import ProtectedRoute from "./components/auth/ProtectedRoute";

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative min-h-dvh w-full overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Desktop: sidebar fixa */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:block lg:w-64">
        <Sidebar />
      </aside>

      {/* Conteúdo: reserva o espaço da sidebar no desktop */}
      <div className="lg:ml-64">
        <TopBar />
        <main className="h-dvh w-full overflow-y-auto overflow-x-hidden">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Mobile: navegação inferior */}
      <div className="lg:hidden">
        <BottomNav />
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const { token, tokenData, loginInProgress } = useContext(AuthContext);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (token && tokenData) {
      dispatch(
        setCredentials({
          user: {
            sub: tokenData.sub,
            email: tokenData.email,
            given_name: tokenData.given_name,
            family_name: tokenData.family_name,
          },
          token,
          userId: tokenData.sub,
        }),
      );
    } else if (!loginInProgress) {
      dispatch(logout());
    }
  }, [token, tokenData, loginInProgress, dispatch]);

  if (loginInProgress) {
    return <div>Loading...</div>;
  }

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100dvh",
        background: "#EAF4F4",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  margin: "0 auto",
                  minHeight: "100dvh",
                  overflow: "hidden",
                }}
              >
                <Login />
              </div>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <AppShell>
                  <Dashboard />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/discover"
            element={
              <ProtectedRoute>
                <AppShell>
                  <Discover />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <AppShell>
                  <Profile />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/activities"
            element={
              <ProtectedRoute>
                <AppShell>
                  <Activities />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-activity"
            element={
              <ProtectedRoute>
                <AddActivity />
              </ProtectedRoute>
            }
          />
          <Route
            path="/activity/:id"
            element={
              <ProtectedRoute>
                <ActivityDetail />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
