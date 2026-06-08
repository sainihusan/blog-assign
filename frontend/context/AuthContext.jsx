"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authService } from "@/services/authService";

const AuthContext = createContext(null);
const tokenKey = "mini_blog_token";
const cookieName = "blog_token";

function writeAuthCookie(token) {
  document.cookie = `${cookieName}=${token}; path=/; max-age=604800; SameSite=Lax`;
}

function clearAuthCookie() {
  document.cookie = `${cookieName}=; path=/; max-age=0; SameSite=Lax`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStoredSession() {
      const storedToken = window.localStorage.getItem(tokenKey);

      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const response = await authService.me();
        setToken(storedToken);
        setUser(response.data.user);
        writeAuthCookie(storedToken);
      } catch (error) {
        window.localStorage.removeItem(tokenKey);
        clearAuthCookie();
      } finally {
        setLoading(false);
      }
    }

    loadStoredSession();
  }, []);

  function storeSession(authData) {
    window.localStorage.setItem(tokenKey, authData.token);
    writeAuthCookie(authData.token);
    setToken(authData.token);
    setUser(authData.user);
  }

  async function register(payload) {
    const response = await authService.register(payload);
    storeSession(response.data);
    return response;
  }

  async function login(payload) {
    const response = await authService.login(payload);
    storeSession(response.data);
    return response;
  }

  async function logout() {
    try {
      if (token) {
        await authService.logout();
      }
    } catch (error) {
      // The client still clears local auth state even if the stateless logout
      // endpoint is unavailable.
    }

    window.localStorage.removeItem(tokenKey);
    clearAuthCookie();
    setToken(null);
    setUser(null);
  }

  function updateStoredUser(nextUser) {
    setUser(nextUser);
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user),
      register,
      login,
      logout,
      updateStoredUser
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
