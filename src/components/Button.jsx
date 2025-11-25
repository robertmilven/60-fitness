import React from 'react';
import '../styles/components.css';

const Button = ({ children, onClick, variant = 'primary', size = 'large', fullWidth = false, ...props }) => {
    const className = `btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''}`;

    return (
        <button className={className} onClick={onClick} {...props}>
            {children}
        </button>
    );
};

export default Button;
