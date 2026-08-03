import { React, useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import "../auth.form.scss";
import { Link ,useNavigate} from "react-router-dom";
import { Target } from "lucide-react";
import { useAuth } from "../hook/useAuth";

const Login = () => {
    const Navigate=useNavigate()
  const { user, loading, handleLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = async(e) => {
    e.preventDefault();
    await handleLogin({ email, password });
    Navigate("/")
  };
  if (loading) {
    return (
      <div className="loader">
        <DotLottieReact
          src="https://lottie.host/3fa63d19-1b73-4152-8e50-c9315d4fa79a/6Drq5JmWF1.lottie"
          loop
          autoplay
          style={{ width: "500px", height: "300px" }}
        />
      </div>
    );
  }
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">email</label>
            <input
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              type="email"
              id="email"
              placeholder="Enter email"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">password</label>
            <input
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              type="password"
              id="password"
              placeholder="Enter Password"
            />
          </div>
          <button type="submit" className="button primary-button">
            Login
          </button>
        </form>
        <p>
          Already have an account? <Link to={"/register"}>Register</Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Login;
