import { useEffect, useState } from "react";
import { useUser } from "../contexts/UserContext";
import { Navigate } from "react-router-dom";
import Login from "./Login";
export default function Logout() {
  const [isLoading, setIsLoading] = useState(true);
  const { logout } = useUser();
  useEffect(() => {
    async function performLogout() {
      await logout();
      setIsLoading(false);
    }
    performLogout();
  }, [logout]);
  if (isLoading) {
    return (
      <>
        <h3>Loging out...</h3>
      </>
    );
  } else {
    return <Navigate to={<Login />} replace />;
  }
}
