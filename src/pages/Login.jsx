import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, GoogleAuth } from "../firebase/firebase";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "../firebase/useAuth";
import SignUpModal from "./SignUpModal.jsx";
import ResetPasswordModal from "./ResetPassowrdModal.jsx";
import '../css/login.css';


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showSignUp, setShowSignUp] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const validateForm = () => {
    if (!email.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Enter a valid email";
    if (!password.trim()) return "Password is required";
    return null;
  };


  // Login with Email/Password
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.log(err);
      setError("Oops! You have wrong email or password! ");
    }
  };

  // Login with Google
  const handleGoogleLogin = async () => {
    setError("");

    try {
      await signInWithPopup(auth, GoogleAuth); 
    } catch (err) {
      console.log(err);
      setError("Google sign-in failed");
    }
  };

    return (
        <div className="login-page">
          <div className="login-card">
            <h1 className="login-title">Welcome Back</h1>
            {error && <p className="login-error">{error}</p>}

            <form onSubmit={handleLogin} className="login-form">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" className="btn-login">
                Sign In
              </button>

              <button type="button" onClick={handleGoogleLogin} className="btn-google">
                <FcGoogle size={20} />
                <span>Sign in with Google</span>
              </button>
            </form>
            

          
            <div className="password-reset">
              {/* For users who forgot their password */}
              <p className="forgot-link" onClick={() => setShowResetModal(true)}>
                Forgot Password?
              </p>

              {/* For users who don't have an account */}
              <p className="signup-link" onClick={() => setShowSignUp(true)}>
                  Don’t have an account?
              </p>
            </div>
        

            {showSignUp && <SignUpModal onClose={() => setShowSignUp(false)} />}
            {showResetModal && <ResetPasswordModal onClose={() => setShowResetModal(false)} />}
          </div>
          
        </div>
        
      );
    }