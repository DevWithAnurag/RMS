import React, { useState } from "react";
import emailjs from "emailjs-com";
import './login.css';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [enteredOtp, setEnteredOtp] = useState("");

    const sendOtpEmail = (otp) => {
        const templateParams = {
            email: email,
            passcode: otp,
            time: "15 minutes"
        };

        emailjs.send(
            "service_uyn04bd",     // Your Service ID
            "template_bnxybls",    // Your Template ID
            templateParams,
            "qG3H_kUrPLCCzcJLB"    // Your Public/User ID
        )
            .then((res) => {
                console.log("Email sent:", res.status);
                alert("OTP sent to your email!");
            })
            .catch((err) => {
                console.error("Email sending failed:", err);
                alert("Failed to send OTP.");
            });
    };

    const handleLogin = () => {
        if (!email || !password) {
            alert("Please enter email and password.");
            return;
        }

        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        setGeneratedOtp(otp);
        sendOtpEmail(otp);
        setShowOtpInput(true);
    };

    const handleVerifyOtp = () => {
        if (enteredOtp === generatedOtp) {
            localStorage.setItem("username", email);
            alert("Login successful ✅");
            window.location.href = "/";
        } else {
            alert("Invalid OTP ❌");
        }
    };

    return (
        <div className="login-container">
            <div className="heading">
                <h2>Login</h2>
            </div>

            {!showOtpInput ? (
                <>
                    <div className="email-container">
                        <label htmlFor="email">Enter Your Email</label>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            id="email"
                        />
                    </div>

                    <div className="password-container">
                        <label htmlFor="password">Enter Your Password</label>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            id="password"
                        />
                    </div>

                    <div className="btn">
                        <button onClick={handleLogin}>Send OTP</button>
                    </div>
                </>
            ) : (
                <>
                    <div className="otp-container">
                        <label htmlFor="otp">Enter OTP sent to <b>{email}</b></label>
                        <input
                            type="text"
                            placeholder="Enter 4-digit OTP"
                            value={enteredOtp}
                            onChange={(e) => setEnteredOtp(e.target.value)}
                            id="otp"
                        />
                    </div>

                    <div className="btn">
                        <button onClick={handleVerifyOtp}>Verify OTP</button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Login;
