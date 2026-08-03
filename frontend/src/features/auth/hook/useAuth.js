import { useContext } from "react";
import { AuthContex } from "../auth.contex.jsx";
import { register, login, logout, getMe } from "../service/auth.api.js";
export const useAuth = () => {
  const context = useContext(AuthContex);
  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    try {
      const data = await login({ email, password });
      setUser(data.user);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };
  const handleRegister = async ({ email, password, username }) => {
    setLoading(true);
    try {
      const data = await register({ email, password, username });
      setUser(data.user);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };
  const handleLogout = async () => {
    setLoading(true);
    try {
      const data = await logout();
      setUser(null);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
  };
};
