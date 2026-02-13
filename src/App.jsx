import "./App.css";
import { Route, Routes, Navigate } from "react-router-dom";
import RequireAuth from "./middleware/RequireAuth";
import Profile from "./components/Profile";
import Login from "./components/Login";
import Logout from "./components/Logout";
import UserList from "./components/UserList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/profile"
        element={
          <RequireAuth>
            <Profile />
          </RequireAuth>
        }
      />
      <Route
        path="/users"
        element={
          <RequireAuth>
            <UserList />
          </RequireAuth>
        }
      />
      <Route
        path="/logout"
        element={
          <RequireAuth>
            <Logout />
          </RequireAuth>
        }
      />
    </Routes>
  );
}
export default App;
