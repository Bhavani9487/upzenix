import { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialValues = {
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  password: "",
  countryCode: "",
  phone: "",
  country: "",
  city: "",
  pan: "",
  aadhaar: "",
};

function validate(values) {
  const errors = {};

  // First Name
  if (!values.firstName.trim()) {
    errors.firstName = "First Name is required";
  }

  // Last Name
  if (!values.lastName.trim()) {
    errors.lastName = "Last Name is required";
  }

  // Username
  if (!values.username.trim()) {
    errors.username = "Username is required";
  } else if (values.username.length < 3) {
    errors.username = "Username must be at least 3 characters";
  }

  // Email
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else {
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(values.email)) {
      errors.email = "Enter a valid email address";
    }
  }

  // Password
  if (!values.password.trim()) {
    errors.password = "Password is required";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  // Country Code
  if (!values.countryCode.trim()) {
    errors.countryCode = "Country code is required";
  } else {
    const ccRegex = /^\+\d{1,3}$/; // +91, +1 etc.
    if (!ccRegex.test(values.countryCode)) {
      errors.countryCode = "Use format like +91";
    }
  }

  // Phone
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required";
  } else {
    const phoneRegex = /^\d{10}$/; // 10 digits
    if (!phoneRegex.test(values.phone)) {
      errors.phone = "Enter a 10-digit phone number";
    }
  }

  // Country
  if (!values.country.trim()) {
    errors.country = "Country is required";
  }

  // City
  if (!values.city.trim()) {
    errors.city = "City is required";
  }

  // PAN
  if (!values.pan.trim()) {
    errors.pan = "PAN is required";
  } else {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i;
    if (!panRegex.test(values.pan)) {
      errors.pan = "Enter a valid PAN (e.g., ABCDE1234F)";
    }
  }

  // Aadhaar
  if (!values.aadhaar.trim()) {
    errors.aadhaar = "Aadhaar is required";
  } else {
    const aadhaarRegex = /^\d{12}$/;
    if (!aadhaarRegex.test(values.aadhaar)) {
      errors.aadhaar = "Enter a 12-digit Aadhaar number";
    }
  }

  return errors;
}

export default function RegistrationForm() {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    const newFormData = {
      ...formData,
      [name]: value,
    };

    setFormData(newFormData);

    // validate on each change
    const validationErrors = validate(newFormData);
    setErrors(validationErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // all good → go to summary page with form data
      navigate("/summary", { state: formData });
    }
  };

  const isFormValid =
    Object.keys(errors).length === 0 &&
    Object.values(formData).every((val) => val.trim() !== "");

  return (
    <div className="page-wrapper">
      <div className="card">
        <h1 className="title">React Registration Form</h1>
        <p className="subtitle">All fields are required.</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* First Name */}
          <div className="form-group">
            <label htmlFor="firstName">
              First Name <span className="required">*</span>
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
              className={errors.firstName ? "input input-error" : "input"}
            />
            {errors.firstName && (
              <p className="error-text">{errors.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div className="form-group">
            <label htmlFor="lastName">
              Last Name <span className="required">*</span>
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
              className={errors.lastName ? "input input-error" : "input"}
            />
            {errors.lastName && (
              <p className="error-text">{errors.lastName}</p>
            )}
          </div>

          {/* Username */}
          <div className="form-group">
            <label htmlFor="username">
              Username <span className="required">*</span>
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              className={errors.username ? "input input-error" : "input"}
            />
            {errors.username && (
              <p className="error-text">{errors.username}</p>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">
              Email <span className="required">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "input input-error" : "input"}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">
              Password <span className="required">*</span>
            </label>
            <div className="password-wrapper">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? "input input-error" : "input"}
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <p className="error-text">{errors.password}</p>
            )}
          </div>

          {/* Phone + Country Code */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="countryCode">
                Country Code <span className="required">*</span>
              </label>
              <input
                id="countryCode"
                name="countryCode"
                type="text"
                placeholder="+91"
                value={formData.countryCode}
                onChange={handleChange}
                className={errors.countryCode ? "input input-error" : "input"}
              />
              {errors.countryCode && (
                <p className="error-text">{errors.countryCode}</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                Phone No <span className="required">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? "input input-error" : "input"}
              />
              {errors.phone && <p className="error-text">{errors.phone}</p>}
            </div>
          </div>

          {/* Country */}
          <div className="form-group">
            <label htmlFor="country">
              Country <span className="required">*</span>
            </label>
            <input
              id="country"
              name="country"
              type="text"
              value={formData.country}
              onChange={handleChange}
              className={errors.country ? "input input-error" : "input"}
            />
            {errors.country && <p className="error-text">{errors.country}</p>}
          </div>

          {/* City */}
          <div className="form-group">
            <label htmlFor="city">
              City <span className="required">*</span>
            </label>
            <input
              id="city"
              name="city"
              type="text"
              value={formData.city}
              onChange={handleChange}
              className={errors.city ? "input input-error" : "input"}
            />
            {errors.city && <p className="error-text">{errors.city}</p>}
          </div>

          {/* PAN */}
          <div className="form-group">
            <label htmlFor="pan">
              PAN <span className="required">*</span>
            </label>
            <input
              id="pan"
              name="pan"
              type="text"
              value={formData.pan}
              onChange={handleChange}
              className={errors.pan ? "input input-error" : "input"}
            />
            {errors.pan && <p className="error-text">{errors.pan}</p>}
          </div>

          {/* Aadhaar */}
          <div className="form-group">
            <label htmlFor="aadhaar">
              Aadhaar <span className="required">*</span>
            </label>
            <input
              id="aadhaar"
              name="aadhaar"
              type="text"
              value={formData.aadhaar}
              onChange={handleChange}
              className={errors.aadhaar ? "input input-error" : "input"}
            />
            {errors.aadhaar && (
              <p className="error-text">{errors.aadhaar}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="primary-btn"
            disabled={!isFormValid}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
