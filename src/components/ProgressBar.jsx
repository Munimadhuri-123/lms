import React from 'react';

const ProgressBar = ({ progress, height = '8px', color = 'var(--primary)' }) => {
    return (
        <div style={{
            width: '100%',
            background: '#e2e8f0',
            borderRadius: '999px',
            height: height,
            overflow: 'hidden'
        }}>
            <div style={{
                width: `${progress}%`,
                background: color,
                height: '100%',
                borderRadius: '999px',
                transition: 'width 1s ease-in-out'
            }} />
        </div>
    );
};

export default ProgressBar;
