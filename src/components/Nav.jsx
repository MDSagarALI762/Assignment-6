import { Link, useNavigate } from "react-router-dom";

import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../contexts/Auth";

const Nav = () => {
  const { userLoggedIn, role } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };
  return (
    <div>
      <ul style={{ listStyle: "none" }}>
        <li>
          <Link to="/">Home</Link>
        </li>

        {userLoggedIn && role === "admin" && (
          <li>
            <Link to="/add-product">Add Product</Link>
          </li>
        )}

        {userLoggedIn && (
          <li>
            <Link to="/cart">Cart</Link>
          </li>
        )}
        {!userLoggedIn && (
          <>
            <li>
              <Link to="/sign-up">Sign Up</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
          </>
        )}
        {userLoggedIn && (
          <li>
            <button onClick={handleLogout}>Log Out</button>
          </li>
        )}
      </ul>
    </div>
  );
};

export default Nav;
