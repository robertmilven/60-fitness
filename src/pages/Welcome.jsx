import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/pages.css';

const Welcome = () => {
    const navigate = useNavigate();

    return (
        <div className="page-container welcome-page">
            <header className="welcome-header">
                <h1>Keep Fit Over 60</h1>
                <p>Your daily companion for health and vitality.</p>
            </header>

            <main className="welcome-actions">
                <Button onClick={() => navigate('/create-account')} fullWidth>
                    Create Account
                </Button>
                <div className="spacer"></div>
                <Button variant="secondary" onClick={() => navigate('/login')} fullWidth>
                    Log In
                </Button>
            </main>
        </div>
    );
};

export default Welcome;
