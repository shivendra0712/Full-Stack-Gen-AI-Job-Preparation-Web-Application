import { useContext } from "react";
import { AuthContext } from "../auth.content";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
  const { loading, setLoading, user, setUser } = useContext(AuthContext);

  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    try {
     
      const data = await login({ email, password });
      console.log("data from login", data);
      setUser(data.user);
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (credentials) => {
     setLoading(true);
    try {
   
    const data = await register(credentials);
    setUser(data.user);
    }
    catch (error) {
      console.error("Registration failed:", error);
    }
    
    finally {
    setLoading(false);
    }
  };

  const handleLogout = async () => {

    setLoading(true);
    try {
    await logout();
    setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
    setLoading(false);
    }
  };

  const handleGetMe = async () => {
    setLoading(true);
    try {
    const data = await getMe();
    setUser(data.user);
    } catch (error) {
      console.error("Fetching user data failed:", error);
    } finally {
    setLoading(false);
    }
  };

  return {
    loading,
    user,
    handleLogin,
    handleRegister,
    handleLogout,
    handleGetMe,
  };
};
