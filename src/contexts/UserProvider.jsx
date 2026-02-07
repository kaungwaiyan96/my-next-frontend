import { useState, useCallback, useMemo } from "react";
import { UserContext } from "./UserContext";

export function UserProvider({ children }) {
  const initialUser = JSON.parse(localStorage.getItem("session")) ?? {
    isLoggedIn: false,
    name: "",
    email: "",
  };
  const API_URL = import.meta.env.VITE_API_URL;
  const [user, setUser] = useState(initialUser);

  const login = useCallback(async (email, password) => {
    try {
      const result = await fetch(`${API_URL}/api/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
        credentials: "include",
      });

      if (result.status != 200) {
        console.log("Login Failed");
        return false;
      } else {
        console.log("result: ", result);
        const newUser = { isLoggedIn: true, name: "", email: email };
        setUser(newUser);
        localStorage.setItem("session", JSON.stringify(newUser));
        return true;
      }
    } catch (error) {
      console.log("Login Exception: ", error);
      return false;
    }
  }, [API_URL]);

  const logout = useCallback(async () => {
    await fetch(`${API_URL}/api/user/logout`, {
      method: "POST",
      credentials: "include",
    });
    const newUser = { isLoggedIn: false, name: "", email: "" };
    setUser(newUser);
    localStorage.setItem("session", JSON.stringify(newUser));
  }, [API_URL]);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}
