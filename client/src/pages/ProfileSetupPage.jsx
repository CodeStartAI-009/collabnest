import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../api";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Label, Input, Textarea, Button, Badge } from "../components/components";
import { X } from "lucide-react";
import "../styles/Auth.css";

export default function ProfileSetupPage() {
  const { token, user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    bio: "",
    role: "",
    skills: [],
    interests: "",
  });
  const [skillInput, setSkillInput] = useState("");
  const [message, setMessage] = useState("");

  const suggestedSkills = [
    "React", "Node.js", "Python", "UI/UX Design", "Product Management",
    "TypeScript", "Mobile Development", "DevOps", "Data Science", "Marketing"
  ];

  const addSkill = (skill) => {
    if (!form.skills.includes(skill)) {
      setForm({ ...form, skills: [...form.skills, skill] });
    }
  };

  const removeSkill = (skill) => {
    setForm({ ...form, skills: form.skills.filter((s) => s !== skill) });
  };

  const handleSubmit = async () => {
    try {
      const res = await API.put("/auth/profile", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      login({ ...user, ...res.data.profile }, token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to complete profile.");
    }
  };

  return (
    <div className="auth-page">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Complete Your Profile</CardTitle>
          <CardDescription>
            Tell us more about yourself to find better collaborators
          </CardDescription>
        </CardHeader>

        <CardContent>
          {message && <p className="form-error">{message}</p>}

          {/* Bio */}
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            placeholder="Tell us about yourself..."
          />

          {/* Role */}
          <Label htmlFor="role">Primary Role</Label>
          <Input
            id="role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="e.g., Full-Stack Developer"
          />

          {/* Skills */}
          <Label>Skills</Label>
          <Input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && skillInput.trim()) {
                e.preventDefault();
                addSkill(skillInput.trim());
                setSkillInput("");
              }
            }}
            placeholder="Type a skill and press Enter"
          />
          {form.skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {form.skills.map((skill) => (
                <Badge key={skill} className="bg-blue-600 text-white gap-1">
                  {skill}
                  <button
                    onClick={() => removeSkill(skill)}
                    className="hover:bg-white/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          {/* Suggested skills */}
          <div className="mt-3">
            <p className="text-gray-600 text-sm mb-1">Suggested skills:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedSkills
                .filter((skill) => !form.skills.includes(skill))
                .map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="cursor-pointer hover:bg-gray-100"
                    onClick={() => addSkill(skill)}
                  >
                    + {skill}
                  </Badge>
                ))}
            </div>
          </div>

          {/* Interests */}
          <Label htmlFor="interests" className="mt-4">Interests & Goals</Label>
          <Textarea
            id="interests"
            value={form.interests}
            onChange={(e) => setForm({ ...form, interests: e.target.value })}
            placeholder="What kind of projects interest you?"
          />

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <Button variant="outline" className="flex-1" onClick={() => navigate("/dashboard")}>
              Skip for Now
            </Button>
            <Button className="flex-1" onClick={handleSubmit}>
              Complete Profile
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
