import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import '../styles/pages.css';

const HealthIntake = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        weight: '',
        height: '',
        mobility: 'fully_mobile',
        conditions: [],
        diet: []
    });

    const handleCheckboxChange = (category, value) => {
        setFormData(prev => {
            const list = prev[category];
            if (list.includes(value)) {
                return { ...prev, [category]: list.filter(item => item !== value) };
            } else {
                return { ...prev, [category]: [...list, value] };
            }
        });
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <h2>Health Profile</h2>
                <p>Help us personalize your plan.</p>
            </header>

            <div className="form-container">
                <div className="row">
                    <Input
                        id="weight"
                        label="Weight (lbs)"
                        type="number"
                        value={formData.weight}
                        onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    />
                    <Input
                        id="height"
                        label="Height (ft/in)"
                        type="text"
                        value={formData.height}
                        onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    />
                </div>

                <div className="section">
                    <label className="section-label">Mobility Level</label>
                    <div className="radio-group">
                        {['Fully Mobile', 'Limited Mobility', 'Seated Preferred'].map((level) => (
                            <label key={level} className="radio-option">
                                <input
                                    type="radio"
                                    name="mobility"
                                    value={level.toLowerCase().replace(' ', '_')}
                                    checked={formData.mobility === level.toLowerCase().replace(' ', '_')}
                                    onChange={(e) => setFormData({ ...formData, mobility: e.target.value })}
                                />
                                <span className="radio-text">{level}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="section">
                    <label className="section-label">Existing Conditions</label>
                    <div className="checkbox-group">
                        {['Arthritis', 'Hypertension', 'Back Pain', 'Diabetes'].map((condition) => (
                            <label key={condition} className="checkbox-option">
                                <input
                                    type="checkbox"
                                    checked={formData.conditions.includes(condition)}
                                    onChange={() => handleCheckboxChange('conditions', condition)}
                                />
                                <span className="checkbox-text">{condition}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="section">
                    <label className="section-label">Dietary Preferences</label>
                    <div className="checkbox-group">
                        {['Vegetarian', 'Low Sodium', 'Diabetic Friendly', 'Gluten Free'].map((diet) => (
                            <label key={diet} className="checkbox-option">
                                <input
                                    type="checkbox"
                                    checked={formData.diet.includes(diet)}
                                    onChange={() => handleCheckboxChange('diet', diet)}
                                />
                                <span className="checkbox-text">{diet}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="form-actions">
                    <Button onClick={() => navigate('/subscription')} fullWidth>
                        Next Step
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default HealthIntake;
