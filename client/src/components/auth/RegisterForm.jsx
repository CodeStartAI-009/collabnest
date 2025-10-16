import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import API from "../../api";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Input, Label, Button } from "../components";
import "../../styles/Auth.css";

export default function SignupPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      // Combine firstName and lastName as fullName for the backend
      const payload = {
        fullName: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
        password: form.password,
      };

      const res = await API.post("/auth/register", payload);
      login(res.data.user, res.data.token);
      navigate("/profile-setup");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-page">
      <Card>
        <CardHeader>
          <CardTitle>Join CollabNest</CardTitle>
          <CardDescription>Create your account to start collaborating</CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="form-error">{error}</p>}

          <div className="form-row">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                placeholder="John"
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                placeholder="Doe"
              />
            </div>
          </div>

          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />

          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
          />

          <Button className="full-width" onClick={handleSubmit}>
            Continue
          </Button>

          <div className="switch-link">
            Already have an account?{" "}
            <button onClick={() => navigate("/login")}>Sign in</button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
