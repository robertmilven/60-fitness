import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import '../styles/pages.css';

const CreateAccount = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        email: '',
        password: '',
        country: '',
        age: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, validation and API call would happen here
        navigate('/health-intake');
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <h2>Create Account</h2>
            </header>

            <form onSubmit={handleSubmit} className="form-container">
                <Input
                    id="firstName"
                    label="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter your first name"
                    required
                />

                <Input
                    id="email"
                    type="email"
                    label="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    required
                />

                <div className="password-group">
                    <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        label="Password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create a password"
                        required
                    />
                    <button
                        type="button"
                        className="toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>

                <Input
                    id="country"
                    label="Country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="e.g. United States"
                />

                <Input
                    id="age"
                    type="number"
                    label="Age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="e.g. 65"
                    required
                />

                <div className="form-actions">
                    <Button type="submit" fullWidth>Continue</Button>
                </div>
            </form>
        </div>
    );
};

export default CreateAccount;
