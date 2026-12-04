
import { createContext, useContext, useState, useEffect } from "react";

import {
  registerUser,
  loginUser,
  getUserById,
  checkUsername as checkUsernameAPI
} from "../services/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch current user
  const fetchCurrentUser = async () => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const userData = await getUserById(userId);
      setUser(userData);
    } catch (error) {
      console.error("Failed to fetch user:", error);
      localStorage.removeItem("userId");
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Login
  const login = async ({ email, password }) => {
    setIsLoading(true);

    try {
      const users = await loginUser(email);

      const foundUser = users.find(
        (item) => item.password === password
      );

      if (!foundUser) {
        throw new Error("Invalid email or password");
      }

      localStorage.setItem("userId", foundUser.id);
      setUser(foundUser);

      return foundUser;

    } finally {
      setIsLoading(false);
    }
  };

  // Register
  const register = async (userData) => {
    setIsLoading(true);

    try {
      const usernameExists = await checkUsernameAPI(
        userData.username
      );

      if (usernameExists) {
        throw new Error("Username already exists");
      }

      const existingEmails = await loginUser(userData.email);

      if (existingEmails.length > 0) {
        throw new Error("Email already exists");
      }

      const newUser = {
        ...userData,
        createdAt: new Date().toISOString()
      };

      const createdUser = await registerUser(newUser);

      return createdUser;

    } finally {
      setIsLoading(false);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };

  // Check authentication
  const isAuthenticated = () => {
    return user !== null;
  };

  // Check username
  const checkUsername = async (username) => {
    return await checkUsernameAPI(username);
  };

  // Fetch user when application starts
  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};
