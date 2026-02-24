import { GithubAuthProvider, signInWithPopup } from "firebase/auth";
import React, { useState } from "react";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import classes from "./form.module.css";
const GithubBtn = ({ type }) => {
  const [user, setUser] = useState({ email: "", password: "" });

  const [errorMessage, setErrorMessege] = useState("");
  const navigate = useNavigate();
  //signin with github
  const githubProvider = new GithubAuthProvider();

  const handleGithubBtn = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      const loggedUser = result.user;
      setUser(loggedUser);

      await setDoc(doc(db, "users", loggedUser.uid), {
        email: loggedUser.email,
        role: "user",
      });

      navigate("/");
    } catch (error) {
      setErrorMessege(error.message);
      console.error(error);
    }
  };
  return (
    <div>
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

      <button onClick={handleGithubBtn} className={classes.actions}>
        {type === "login" ? "Login" : "Signin"} with Github
      </button>
    </div>
  );
};

export default GithubBtn;
