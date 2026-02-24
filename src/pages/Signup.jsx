import classes from "./form.module.css";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import GoogleBtn from "../components/GoogleBtn";
import GithubBtn from "../components/GithubBtn";

const SignupForm = () => {
  const [user, setUser] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessege] = useState("");
  const navigate = useNavigate();
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, user.email, user.password);
      await setDoc(doc(db, "users", auth.currentUser.uid), {
        email: user.email,
        role: "user",
      });
      setIsLoading(false);
      setErrorMessege("");
      navigate("/login");
    } catch (error) {
      setIsLoading(false);
      setErrorMessege(error.messege);
    }
  };

  return (
    <main>
      <section className={classes.auth}>
        <h1>Please Register</h1>
        <form onSubmit={submitHandler}>
          <div className={classes.control}>
            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className={classes.control}>
            <label htmlFor="password">Your Password</label>
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className={classes.actions}>
            {!isLoading && <button>Register</button>}
            {isLoading && <p>Creating New User</p>}
            {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
          </div>
        </form>
        <GoogleBtn></GoogleBtn>
        <GithubBtn></GithubBtn>
      </section>
    </main>
  );
};

export default SignupForm;
