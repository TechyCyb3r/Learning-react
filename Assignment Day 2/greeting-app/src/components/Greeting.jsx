import React, { useState } from 'react';

const RegistrationForm = () => {

    const [name, setName] = useState("");
    const [nameError, setNameError] = useState("");

    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");

    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");
    const [confirmPasswordError, setConfirmPasswordError] = useState("");

    const [success, setSuccess] = useState("");

    // NAME
    const handleName = (e) => {
        const value = e.target.value;
        setName(value);

        if (value.length < 2) {
            setNameError("Name must be at least 2 characters");
        } else {
            setNameError("");
        }
    };

    // EMAIL
    const handleEmail = (e) => {
        const value = e.target.value;
        setEmail(value);

        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(value)) {
            setEmailError("Enter a valid email");
        } else {
            setEmailError("");
        }
    };

    // PASSWORD
    const handlePassword = (e) => {
        const value = e.target.value;
        setPassword(value);

        if (value.length < 8) {
            setPasswordError("Password must be at least 8 characters");
        } else {
            setPasswordError("");
        }
    };

    // CONFIRM PASSWORD
    const handleConfirmPassword = (e) => {
        const value = e.target.value;
        setConfirmPassword(value);

        if (value !== password) {
            setConfirmPasswordError("Passwords do not match");
        } else {
            setConfirmPasswordError("");
        }
    };

    // BUTTON DISABLED LOGIC
    const isDisabled =
        !name || !email || !password || !confirmPassword ||
        nameError || emailError || passwordError || confirmPasswordError;

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess("Registration Successful!");
    };

    return (
        <div style={{ padding: "20px", width: "350px" }}>
            <h2>Registration</h2>

            <form onSubmit={handleSubmit}>

                {/* Name */}
                <label>Name:</label>
                <input type="text" onChange={handleName} />
                <p style={{ color: "red" }}>{nameError}</p>

                {/* Email */}
                <label>Email:</label>
                <input type="text" onChange={handleEmail} />
                <p style={{ color: "red" }}>{emailError}</p>

                {/* Password */}
                <label>Password:</label>
                <input type="password" onChange={handlePassword} />
                <p style={{ color: "red" }}>{passwordError}</p>

                {/* Confirm Password */}
                <label>Confirm Password:</label>
                <input type="password" onChange={handleConfirmPassword} />
                <p style={{ color: "red" }}>{confirmPasswordError}</p>

                <button disabled={isDisabled} style={{ marginTop: "10px" }}>
                    Register
                </button>
            </form>

            <h3 style={{ color: "green" }}>{success}</h3>
            <p>Your Name: {name}</p>
            <p>Your Email: {email}</p>
        </div>
    );
};

export default RegistrationForm;
