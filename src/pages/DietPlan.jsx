import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/pages.css';

const DietPlan = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('today');

    const meals = [
        { type: 'Breakfast', name: 'Oatmeal with Berries', calories: 350, time: '10 min' },
        { type: 'Lunch', name: 'Grilled Chicken Salad', calories: 450, time: '20 min' },
        { type: 'Dinner', name: 'Baked Salmon & Veggies', calories: 500, time: '30 min' },
        { type: 'Snack', name: 'Apple & Almonds', calories: 150, time: '5 min' },
    ];

    return (
        <div className="page-container">
            <header className="page-header">
                <Button variant="secondary" size="small" onClick={() => navigate('/dashboard')}>
                    ← Back
                </Button>
                <h2>Your Meal Plan</h2>
            </header>

            <div className="diet-tabs">
                <button
                    className={`tab-btn ${activeTab === 'today' ? 'active' : ''}`}
                    onClick={() => setActiveTab('today')}
                >
                    Today
                </button>
                <button
                    className={`tab-btn ${activeTab === 'shopping' ? 'active' : ''}`}
                    onClick={() => setActiveTab('shopping')}
                >
                    Shopping List
                </button>
            </div>

            {activeTab === 'today' ? (
                <div className="meal-list">
                    {meals.map((meal, index) => (
                        <div key={index} className="meal-card">
                            <div className="meal-header">
                                <span className="meal-type">{meal.type}</span>
                                <span className="meal-time">🕒 {meal.time}</span>
                            </div>
                            <h3>{meal.name}</h3>
                            <p>{meal.calories} Calories</p>
                            <Button size="small" variant="secondary" fullWidth>View Recipe</Button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="shopping-list">
                    <h3>Grocery List</h3>
                    <div className="checklist-item">
                        <input type="checkbox" id="item1" className="large-checkbox" />
                        <label htmlFor="item1">Oats</label>
                    </div>
                    <div className="checklist-item">
                        <input type="checkbox" id="item2" className="large-checkbox" />
                        <label htmlFor="item2">Blueberries</label>
                    </div>
                    <div className="checklist-item">
                        <input type="checkbox" id="item3" className="large-checkbox" />
                        <label htmlFor="item3">Chicken Breast</label>
                    </div>
                    <div className="checklist-item">
                        <input type="checkbox" id="item4" className="large-checkbox" />
                        <label htmlFor="item4">Salmon Fillet</label>
                    </div>
                    <Button fullWidth style={{ marginTop: '20px' }}>Export List</Button>
                </div>
            )}
        </div>
    );
};

export default DietPlan;
