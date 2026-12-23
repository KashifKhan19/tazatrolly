import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ResetPassword.css';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleResetPassword = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setMessage("Passwords do not match");
            return;
        }
        try {
            const response = await axios.put(`${process.env.REACT_APP_API_URL}/users/passwordreset/${token}`, { password });
            if (response.data.success) {
                setMessage("Password reset successful. Redirecting to login...");
                setTimeout(() => navigate('/signin'), 3000);
            } else {
                setMessage(response.data.message);
            }
        } catch (error) {
            setMessage("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="resetpassword-container">
            <div className="resetpassword-form">
                <h2>Reset Password</h2>
                {message && <p className="message">{message}</p>}
                <form onSubmit={handleResetPassword}>
                    <div className="form-group">
                        <label htmlFor="password">New Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-resetpassword">Reset Password</button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;
