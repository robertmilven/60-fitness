import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/pages.css';

const Tracker = () => {
    const navigate = useNavigate();
    const [weight, setWeight] = useState('');
    const [showCelebration, setShowCelebration] = useState(false);

    const handleKeypadClick = (num) => {
        if (num === 'back') {
            setWeight(prev => prev.slice(0, -1));
        } else if (num === 'enter') {
            // Mock save
            setShowCelebration(true);
            setTimeout(() => setShowCelebration(false), 3000);
        } else {
            setWeight(prev => prev + num);
        }
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <Button variant="secondary" size="small" onClick={() => navigate('/dashboard')}>
                    ← Back
                </Button>
                <h2>Track Progress</h2>
            </header>

            {showCelebration && (
                <div className="celebration-overlay">
                    <div className="celebration-content">
                        🎉 Great Job! Progress Recorded.
                    </div>
                </div>
            )}

            <div className="tracker-section">
                <h3>Current Weight</h3>
                <div className="weight-display">
                    {weight || '--'} <span className="unit">lbs</span>
                </div>

                <div className="keypad">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0, 'back'].map((key) => (
                        <button
                            key={key}
                            className={`keypad-btn ${key === 'back' ? 'back-btn' : ''}`}
                            onClick={() => handleKeypadClick(key)}
                        >
                            {key === 'back' ? '⌫' : key}
                        </button>
                    ))}
                </div>
                <Button fullWidth onClick={() => handleKeypadClick('enter')} style={{ marginTop: '20px' }}>
                    Save Entry
                </Button>
            </div>

            <div className="progress-section">
                <h3>Your Journey</h3>
                <p className="progress-text">You're 30% of the way to your goal — keep going!</p>

                <div className="chart-placeholder">
                    {/* Simple CSS Bar Chart Mock */}
                    <div className="bar-chart">
                        <div className="bar" style={{ height: '60%' }} title="Week 1"></div>
                        <div className="bar" style={{ height: '58%' }} title="Week 2"></div>
                        <div className="bar" style={{ height: '55%' }} title="Week 3"></div>
                        <div className="bar" style={{ height: '53%' }} title="Week 4"></div>
                    </div>
                    <div className="chart-labels">
                        <span>W1</span><span>W2</span><span>W3</span><span>W4</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tracker;
