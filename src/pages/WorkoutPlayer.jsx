import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/pages.css';

const WorkoutPlayer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [showCaptions, setShowCaptions] = useState(true);
    const [progress, setProgress] = useState(0);
    const [showBreathPrompt, setShowBreathPrompt] = useState(false);

    // Mock video duration
    const duration = 15 * 60; // 15 mins

    useEffect(() => {
        let interval;
        if (isPlaying) {
            interval = setInterval(() => {
                setProgress(p => {
                    if (p >= duration) {
                        setIsPlaying(false);
                        return duration;
                    }
                    return p + 1;
                });
            }, 1000 / speed);
        }
        return () => clearInterval(interval);
    }, [isPlaying, speed]);

    const handleSkip = (seconds) => {
        setProgress(p => Math.max(0, Math.min(duration, p + seconds)));
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="page-container workout-page">
            <header className="workout-header">
                <Button variant="secondary" size="small" onClick={() => navigate('/dashboard')}>
                    ← Back
                </Button>
                <h2>Morning Stretch</h2>
            </header>

            <div className="video-player-container">
                <div className="video-placeholder">
                    {/* In real app, this would be a <video> element */}
                    <div className="video-content">
                        {isPlaying ? "▶ Video Playing..." : "❚❚ Paused"}
                        <br />
                        <span style={{ fontSize: '3rem' }}>{formatTime(progress)}</span>
                        {showCaptions && <div className="captions-overlay">Now lift your arms slowly...</div>}
                        {showBreathPrompt && <div className="breath-overlay">Take a deep breath...</div>}
                    </div>
                </div>

                <div className="player-controls">
                    <div className="control-row">
                        <button className="control-btn" onClick={() => handleSkip(-10)}>↺ 10s</button>
                        <button
                            className={`play-btn ${isPlaying ? 'playing' : ''}`}
                            onClick={() => setIsPlaying(!isPlaying)}
                        >
                            {isPlaying ? "PAUSE" : "PLAY"}
                        </button>
                        <button className="control-btn" onClick={() => handleSkip(10)}>↻ 10s</button>
                    </div>

                    <div className="control-row secondary-controls">
                        <button
                            className={`toggle-btn ${showCaptions ? 'active' : ''}`}
                            onClick={() => setShowCaptions(!showCaptions)}
                        >
                            CC {showCaptions ? 'ON' : 'OFF'}
                        </button>

                        <div className="speed-control">
                            <span>Speed:</span>
                            <button
                                className={`speed-btn ${speed === 0.75 ? 'active' : ''}`}
                                onClick={() => setSpeed(0.75)}
                            >0.75x</button>
                            <button
                                className={`speed-btn ${speed === 1 ? 'active' : ''}`}
                                onClick={() => setSpeed(1)}
                            >1x</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="workout-info">
                <span className="difficulty-badge moderate">Moderate Intensity</span>
                <p>Focus: Flexibility & Balance</p>
            </div>

            <div className="emergency-shortcut">
                <button className="emergency-btn">Long Press for Help</button>
            </div>
        </div>
    );
};

export default WorkoutPlayer;
