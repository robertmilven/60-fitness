import React, { useState } from 'react';
import Button from './Button';
import '../styles/components.css';

const WalkthroughOverlay = ({ onComplete }) => {
    const [step, setStep] = useState(0);

    const steps = [
        {
            title: "Welcome Aboard!",
            text: "I'm your coach. I'll guide you through your daily fitness journey.",
            target: null // General welcome
        },
        {
            title: "Your Daily Plan",
            text: "Here you'll find your suggested workouts and meals for the day.",
            target: ".daily-plan-card"
        },
        {
            title: "Quick Start",
            text: "In a hurry? Tap here to jump straight into a workout.",
            target: ".quick-start-btn"
        },
        {
            title: "Navigation",
            text: "Use these buttons to switch between Workouts, Diet, and Tracking.",
            target: ".bottom-nav"
        }
    ];

    const handleNext = () => {
        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            onComplete();
        }
    };

    const currentStep = steps[step];

    return (
        <div className="walkthrough-overlay">
            <div className="walkthrough-card">
                <h3>{currentStep.title}</h3>
                <p>{currentStep.text}</p>
                <div className="walkthrough-actions">
                    <Button onClick={handleNext} size="small">
                        {step === steps.length - 1 ? "Let's Go!" : "Next"}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default WalkthroughOverlay;
