import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import WalkthroughOverlay from '../components/WalkthroughOverlay';
import Settings from '../components/Settings';
import '../styles/pages.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [showWalkthrough, setShowWalkthrough] = useState(true);
    const [showSettings, setShowSettings] = useState(false);

    return (
        <div className="page-container dashboard-page">
            {showWalkthrough && <WalkthroughOverlay onClose={() => setShowWalkthrough(false)} />}
            {showSettings && <Settings onClose={() => setShowSettings(false)} />}

            <header className="dashboard-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1>Good Morning, Robert!</h1>
                    <button
                        onClick={() => setShowSettings(true)}
                        style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
                        aria-label="Settings"
                    >
                        ⚙️
                    </button>
                </div>
                <p className="encouragement">"Movement is a celebration of what your body can do."</p>
            </header>

            <div className="reminder-banner">
                <span>📅 Time to log your weight!</span>
                <button className="text-link-small" onClick={() => navigate('/tracker')}>Log Now</button>
            </div>

            <div className="daily-plan-card">
                <h2>Today's Plan</h2>

                <div className="plan-item">
                    <span className="plan-icon">🧘</span>
                    <div className="plan-details">
                        <h3>Morning Stretch</h3>
                        <p>15 mins • Flexibility</p>
                    </div>
                    <Button size="small" onClick={() => navigate('/workout/1')}>Start</Button>
                </div>

                <div className="plan-item">
                    <span className="plan-icon">🥗</span>
                    <div className="plan-details">
                        <h3>Healthy Lunch</h3>
                        <p>Grilled Chicken Salad</p>
                    </div>
                    <Button size="small" variant="secondary" onClick={() => navigate('/diet')}>View</Button>
                </div>
            </div>

            <Button fullWidth size="large" onClick={() => navigate('/library')}>
                Browse Workout Library
            </Button>

            <nav className="bottom-nav">
                <button className="nav-item active">Home</button>
                <button className="nav-item" onClick={() => navigate('/library')}>Workouts</button>
                <button className="nav-item" onClick={() => navigate('/diet')}>Diet</button>
                <button className="nav-item" onClick={() => navigate('/tracker')}>Track</button>
            </nav>
        </div>
    );
};

export default Dashboard;
