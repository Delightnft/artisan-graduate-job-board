import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // ========================================
  // USER
  // ========================================

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");

    return storedUser
      ? JSON.parse(storedUser)
      : null;
  });

  // ========================================
  // TOKEN
  // ========================================

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
  });

  // ========================================
  // LOGIN
  // ========================================

  const login = (userData, userToken) => {
    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    localStorage.setItem("token", userToken);

    setUser(userData);
    setToken(userToken);
  };

  // ========================================
  // UPDATE USER
  // ========================================

  const updateUser = (userData) => {
    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    setUser(userData);
  };

  // ========================================
  // LOGOUT
  // ========================================

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setToken(null);
  };

  // ========================================
  // PROVIDER
  // ========================================

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        updateUser,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ========================================
// USE AUTH
// ========================================

export const useAuth = () => {
  return useContext(AuthContext);
};