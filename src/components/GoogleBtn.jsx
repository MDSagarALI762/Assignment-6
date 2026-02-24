import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import classes from "./form.module.css";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";

const GoogleBtn = ({ type }) => {
  const [user, setUser] = useState({ email: "", password: "" });

  const [errorMessage, setErrorMessege] = useState("");
  const navigate = useNavigate();
  const googleProvider = new GoogleAuthProvider();
  const googleBtn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedUser = result.user;
      setUser(loggedUser);
      await setDoc(doc(db, "users", loggedUser.uid), {
        email: loggedUser.email,
        role: "user",
      });
      navigate("/");
    } catch (error) {
      setErrorMessege(error.messege);
    }
  };
  return (
    <div>
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

      <button onClick={googleBtn} className={classes.actions}>
        {type === "login" ? "Login" : "Signin"} with Google
      </button>
    </div>
  );
};

export default GoogleBtn;
