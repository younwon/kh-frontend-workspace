import { createContext, useContext, useEffect, useState } from "react";
import { getMe } from "../features/member/memberApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [check, setCheck] = useState(
    localStorage.getItem("accessToken") !== null,
  );

  useEffect(() => {
    if (!localStorage.getItem("accessToken")) {
      return;
    }

    getMe()
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      })
      .finally(() => setCheck(false));
  }, []);

  const login = (data) => {
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
    setUser({
      memberId: data.memberId,
      memberName: data.memberName,
      role: data.role,
    });
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, check }}>
      {children}
    </AuthContext.Provider>
  );
}

/*
export function useAuth() {
  const value = useContext(AuthContext);
  return value;
}
*/

export const useAuth = () => useContext(AuthContext);
