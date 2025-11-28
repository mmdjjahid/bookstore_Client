"use client";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";


const ThemeContext = createContext();


export function ThemeProvider({ children }) {
  const [user, setUser] = useState(true);

  const axiosInstance = axios.create({
    baseURL: "http://localhost:3010", 
  
  });

  

  useEffect(() => {
    // Check if we're in the browser environment
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser); // Set the user data from localStorage
    }
  }, []);

  const value = {
user,
axiosInstance,
setUser
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}