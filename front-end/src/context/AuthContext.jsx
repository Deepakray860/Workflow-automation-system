import { createContext, useEffect, useState } from "react";
import {
  login as loginApi,
  register as registerApi,
  logout as logoutApi,
  getProfile,
} from "../api/authApi";

export const AuthContext = createContext(null);

const TOKEN_KEY = "accessToken";

// axios interceptor already returns response.data,
// so these helpers read directly from the response body.
const extractToken = (res) =>
  res?.accessToken || res?.token || res?.data?.accessToken || res?.data?.token;

const extractUser = (res) =>
  res?.user || res?.data?.user || null;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Page refresh par token se user wapas load karo
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      setLoading(false);
      return;
    }

    getProfile()
      .then((res) => setUser(extractUser(res)))
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (credentials) => {
    const res = await loginApi(credentials);

    const token = extractToken(res);
    if (token) localStorage.setItem(TOKEN_KEY, token);

    setUser(extractUser(res));
    return res;
  };

  // Account banao, phir turant login karo
  const register = async (userData) => {
    await registerApi(userData);

    return login({
      email: userData.email,
      password: userData.password,
    });
  };

  const logout = async () => {
    try {
      await logoutApi();
    } catch (err) {
      // ignore, local state dono case me clear hoga
    }

    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;