import React, { createContext, useState } from "react";

// 1. Create the context
export const AuthContext = createContext({
  isLogin: false,
  setIsLogin: (value: boolean) => {},
});
// 2. Create a provider component
export const AuthProvider = ({ children }) => {

    const [isLogin,setIsLogin] = useState(false);


  return (
    <AuthContext.Provider value={{isLogin,setIsLogin}}>
      {children}
    </AuthContext.Provider>
  );
};
