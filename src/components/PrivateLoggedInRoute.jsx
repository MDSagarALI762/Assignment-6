import { Navigate } from "react-router-dom";
import { useAuth } from "../Contexts/Auth";

const PrivateLoggedInRoute = ({ children }) => {
  const { userLoggedIn } = useAuth();
  return userLoggedIn ? children : <Navigate to="/"></Navigate>;
};
export default PrivateLoggedInRoute;
