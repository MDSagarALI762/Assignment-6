import { onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  return useContext(AuthContext);
};
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [role, setRole] = useState("");
  const initializeUser = async (authUser) => {
    if (authUser) {
      setCurrentUser({ ...authUser });
      const docRef = doc(db, "users", authUser.uid);
      const docSnap = await getDoc(docRef);
      const role = docSnap.data().role;
      setRole(role);
      setUserLoggedIn(true);
    } else {
      setCurrentUser(null);
      setUserLoggedIn(false);
      setRole("");
    }
    setIsLoading(false);
  };

  useEffect(() => {
    const unSubscribeFunction = onAuthStateChanged(auth, initializeUser);
    return unSubscribeFunction;
  }, []);
  const value = {
    currentUser,
    role,
    userLoggedIn,
    isLoading,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
