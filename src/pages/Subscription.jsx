import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/pages.css';

const Subscription = () => {
    const navigate = useNavigate();

    const handleSubscribe = () => {
        // Mock subscription success
        navigate('/dashboard');
    };

    return (
        <div className="page-container subscription-page">
            <header className="page-header center-text">
                <h2>Start Your Journey</h2>
                <p>Join thousands of active seniors.</p>
            </header>

            <div className="plan-card">
                <div className="plan-header">
                    <h3>Monthly Access</h3>
                    <span className="price">$9.99<small>/mo</small></span>
                </div>

                <ul className="plan-features">
                    <li>✓ Unlimited Workouts</li>
                    <li>✓ Personalized Meal Plans</li>
                    <li>✓ Progress Tracking</li>
                    <li>✓ 7-Day Free Trial</li>
                </ul>

                <div className="trial-badge">
                    First 7 days free!
                </div>
            </div>

            <div className="subscription-actions">
                <Button onClick={handleSubscribe} fullWidth>
                    Start My Membership
                </Button>

                <button className="text-link">
                    Restore Purchase
                </button>
            </div>
        </div>
    );
};

export default Subscription;
