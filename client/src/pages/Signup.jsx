import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../services/authService";
import "./Auth.css";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contactNumber: "",
    role: "seller",
    gender: "",
    dateOfBirth: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signupUser({
        ...formData,
        dateOfBirth: formData.dateOfBirth || null,
      });
      setSuccess("Account created! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const data = err.response?.data;
      setError(data?.errors?.join(" ") || data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

    const input = (label, name, type = "text", required = true, placeholder = "") => (
    <label>
      {label}
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        required={required}
        placeholder={placeholder}
      />
    </label>
  );

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>

        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          {input("Full Name", "fullName")}
          {input("Email", "email", "email")}
          {input("Contact Number", "contactNumber", "tel", true, "+923001234567")}

          <label>
            Account Type
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="seller">Seller</option>
              <option value="buyer">Buyer</option>
            </select>
          </label>

          <label>
            Gender
            <select name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </label>

          {input("Date of Birth", "dateOfBirth", "date", false)}
          {input("Password", "password", "password")}
          {input("Confirm Password", "confirmPassword", "password")}

          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;