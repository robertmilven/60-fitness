import React from 'react';
import '../styles/components.css';

const Input = ({ label, type = 'text', id, value, onChange, placeholder, ...props }) => {
    return (
        <div className="input-group">
            {label && <label htmlFor={id} className="input-label">{label}</label>}
            <input
                type={type}
                id={id}
                className="input-field"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                {...props}
            />
        </div>
    );
};

export default Input;
