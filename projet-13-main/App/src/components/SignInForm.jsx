import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { loginUser } from "../features/auth/authThunks";
import { selectAuthError, selectAuthStatus } from "../features/auth/authSelectors";
import '../styles/components/SignInForm.scss'

export default function SignInForm() {
  // État local du formulaire
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememeberMe] = useState(false)

  const dispatch = useDispatch();
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    // Thunk avec valeur du formulaire
  const res = await dispatch(loginUser({ email, password, rememberMe }))
    // Si success → on va à la page d'accueil "/"
    if (res.meta.requestStatus === 'fulfilled') {
      navigate('/user', { replace: true })
    }
  };
  return (
    <section className="sign-in-content">
      <i className="fa fa-user-circle sign-in-icon"></i>
      <h1>Sign In</h1>
      <form onSubmit={onSubmit}>
        <div className="input-wrapper">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-wrapper">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="input-remember">
          <input type="checkbox" id="remember-me" checked={rememberMe} onChange={(e) => setRememeberMe(e.target.checked)}/>
          <label htmlFor="remember-me">Remember me</label>{" "}
          {/* c'est ici que ajoutera le storage*/}
        </div>
        <button
          className="sign-in-button"
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Connexion..." : "Sign in"}
        </button>
      </form>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </section>
  );
}
