import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import Login from "./pages/login";

// Minimal dashboard wrapper to keep UI consistent.
const Dashboard = () => {
  return <div className="" />;
};

const AppContext = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="">
        <div className=""></div>
      </div>
    );
  }

  return (
    <div className="">
      <main>
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContext />
      </Router>
    </AuthProvider>
  );
}

export default App;

