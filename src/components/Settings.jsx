import React, { useState, useEffect } from 'react';
import Button from './Button';
import '../styles/components.css';

const Settings = ({ onClose }) => {
    const [highContrast, setHighContrast] = useState(false);
    const [textSize, setTextSize] = useState('medium');

    useEffect(() => {
        if (highContrast) {
            document.body.classList.add('high-contrast');
        } else {
            document.body.classList.remove('high-contrast');
        }
    }, [highContrast]);

    useEffect(() => {
        const root = document.documentElement;
        if (textSize === 'large') {
            root.style.setProperty('--font-size-base', '24px');
        } else if (textSize === 'extra-large') {
            root.style.setProperty('--font-size-base', '28px');
        } else {
            root.style.setProperty('--font-size-base', '20px');
        }
    }, [textSize]);

    return (
        <div className="settings-overlay">
            <div className="settings-card">
                <div className="settings-header">
                    <h3>Accessibility Settings</h3>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="setting-item">
                    <label>High Contrast Mode</label>
                    <button
                        className={`toggle-switch ${highContrast ? 'on' : 'off'}`}
                        onClick={() => setHighContrast(!highContrast)}
                    >
                        {highContrast ? 'ON' : 'OFF'}
                    </button>
                </div>

                <div className="setting-item">
                    <label>Text Size</label>
                    <div className="size-controls">
                        <button
                            className={`size-btn ${textSize === 'medium' ? 'active' : ''}`}
                            onClick={() => setTextSize('medium')}
                        >A</button>
                        <button
                            className={`size-btn ${textSize === 'large' ? 'active' : ''}`}
                            onClick={() => setTextSize('large')}
                            style={{ fontSize: '1.2em' }}
                        >A</button>
                        <button
                            className={`size-btn ${textSize === 'extra-large' ? 'active' : ''}`}
                            onClick={() => setTextSize('extra-large')}
                            style={{ fontSize: '1.5em' }}
                        >A</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
