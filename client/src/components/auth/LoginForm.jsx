import { useState, useContext } from "react";
import API from "../../api";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Input, Label, Button } from "../components";
import "../../styles/Auth.css";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await API.post("/auth/login", form);
      login(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <Card>
        <CardHeader>
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>Sign in to continue collaborating</CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="form-error">{error}</p>}

          <div className="field-group">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="field-group">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <Button className="full-width" onClick={handleSubmit}>
            Login
          </Button>

          <div className="switch-link">
            Don't have an account?{" "}
            <button onClick={() => navigate("/signup")}>Sign up</button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
