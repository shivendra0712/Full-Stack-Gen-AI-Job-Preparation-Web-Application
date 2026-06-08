import { createContext, useEffect, useState } from 'react';
import { getMe } from './services/auth.api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  
 useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getMe();
        console.log("user data", data)
        setUser(data.user);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  } , []);


  return (
    <AuthContext.Provider value={{ loading, setLoading,user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};




