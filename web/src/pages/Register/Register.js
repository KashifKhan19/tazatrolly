import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Register.css';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [verificationCode, setVerificationCode] = useState('');
    const [isVerificationStep, setIsVerificationStep] = useState(false);
    const [userId, setUserId] = useState('');
    const [isLoading, setIsLoading] = useState(false);  // Add loading state
    const navigate = useNavigate();

    const handleRegister = async (event) => {
        event.preventDefault();
        setIsLoading(true); // Show loader when starting registration
        try {
            const response = await axios.post(`${process.env.REACT_APP_API_URL}/users/register`, { name, email, phone, password });
            if (response.data.success) {
                setUserId(response.data.userId);
                setIsVerificationStep(true);
                setError(''); // Clear any previous errors
            } else {
                setError(response.data.message);
            }
        } catch (error) {
            setError('Registration failed. Please try again.');
        } finally {
            setIsLoading(false); // Hide loader after the process is done
        }
    };

    const handleVerify = async (event) => {
        event.preventDefault();
        setIsLoading(true); // Show loader when starting verification
        try {
            const response = await axios.post(`${process.env.REACT_APP_API_URL}/users/verify`, { userId, verificationCode });
            if (response.data.success) {
                localStorage.setItem('token', response.data.token);
                navigate('/');
            } else {
                setError(response.data.message);
            }
        } catch (error) {
            setError('Verification failed. Please try again.');
        } finally {
            setIsLoading(false); // Hide loader after the process is done
        }
    };

    return (
        <div className="register-container">
            <div className="register-form">
                <h2>Register</h2>
                {error && <p className="error">{error}</p>}
                
                {/* Show loader if isLoading is true */}
                {isLoading && <div className="loader">Loading...</div>}
                
                {!isVerificationStep ? (
                    <form onSubmit={handleRegister}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone</label>
                            <input
                                type="tel"
                                id="phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-register">Register</button>
                    </form>
                ) : (
                    <form onSubmit={handleVerify}>
                        <div className="form-group">
                            <label htmlFor="verificationCode">Verification Code</label>
                            <input
                                type="text"
                                id="verificationCode"
                                value={verificationCode}
                                onChange={(e) => setVerificationCode(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-verify">Verify</button>
                    </form>
                )}
                <p className="redirect">
                    Already have an account? <a href="/signin">Sign in here</a>
                </p>
            </div>
        </div>
    );
};

export default Register;
