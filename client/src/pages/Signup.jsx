import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { signupUser } from "../services/authService";

import "./Auth.css";

function Signup() {
  const navigate = useNavigate();

  // Saari fields ek flat object mein (simple rakhne ke liye)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contactNumber: "",
    gender: "",
    dateOfBirth: "",
    nationality: "",
    country: "",
    province: "",
    city: "",
    completeAddress: "",
    postalCode: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Checkbox ki value "checked" hoti hai, baaki ki "value"
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Chhoti si frontend checking (asli validation backend mein hai)
    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    if (!formData.termsAccepted) {
      setError("You must accept Terms and Conditions.");
      return;
    }

    // Backend ko address nested object chahiye, isliye yahan banate hain
    const payload = {
      fullName: formData.fullName,
      email: formData.email,
      contactNumber: formData.contactNumber,
      gender: formData.gender,
      dateOfBirth: formData.dateOfBirth || null,
      nationality: formData.nationality,
      address: {
        country: formData.country,
        province: formData.province,
        city: formData.city,
        completeAddress: formData.completeAddress,
        postalCode: formData.postalCode,
      },
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      termsAccepted: formData.termsAccepted,
    };

    setLoading(true);

    try {
      await signupUser(payload);

      setSuccess("Account created! Login page par ja rahe hain...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const data = err.response?.data;

      // Mongoose validation errors ki list ho to wo bhi dikhao
      if (data?.errors?.length) {
        setError(data.errors.join(" "));
      } else {
        setError(data?.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>

        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Contact Number (e.g. +923001234567)
            <input
              type="text"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              required
            />
          </label>

          <div className="auth-row">
            <label>
              Gender
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label>
              Date of Birth
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
              />
            </label>
          </div>

          <label>
            Nationality
            <input
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
            />
          </label>

          <div className="auth-row">
            <label>
              Country
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Province
              <input
                type="text"
                name="province"
                value={formData.province}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className="auth-row">
            <label>
              City
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Postal Code
              <input
                type="text"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <label>
            Complete Address
            <input
              type="text"
              name="completeAddress"
              value={formData.completeAddress}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Confirm Password
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </label>

          <label className="auth-checkbox">
            <input
              type="checkbox"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={handleChange}
            />
            I accept the Terms and Conditions
          </label>

          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="auth-switch">
          Pehle se account hai? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;