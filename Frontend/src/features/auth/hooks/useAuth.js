import {useContext,useEffect} from "react";
import {AuthContext} from "../auth.context.jsx";
import {
  getMe,
  loginUser as login,
  logoutUser as logout,
  registerUser as register,
} from "../services/auth.api.js";

export const useAuth = () => {
  const {user, setUser, loading, setLoading} = useContext(AuthContext);
  
  const handleLogin = async ({email, password}) => {
    setLoading(true);
    try {
      const userData = await login({email, password});
      setUser(userData);
      return userData;
    } finally {
      setLoading(false);
    }
  }
  const handleRegister = async ({username,email, password}) => {
    setLoading(true);
    try {
      const userData = await register({username,email, password});
      setUser(userData);
      return userData;
    } finally {
      setLoading(false);
    }
  }
  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }
  const handleGetMe = async () => {
    setLoading(true);
    try {
      const userData = await getMe();
      setUser(userData.user);
      return userData.user;
    } finally {
      setLoading(false);
    }
  }

    useEffect(() => {
      const getAndSetUser = async () => {
        try {
          const userData = await getMe();
          setUser(userData);
        } catch (error) {
          console.error("Error fetching user data:", error);
        } finally {
          setLoading(false);
        }
      };
  
      getAndSetUser();
    }, []);
  
  return { handleLogin, handleRegister, handleLogout, handleGetMe,user, loading };
};
