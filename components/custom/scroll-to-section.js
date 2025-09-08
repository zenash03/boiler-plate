import React from 'react';

const ScrollToSection = ({href, children, className}) => {

    const handleScroll = (sectionId) => {
        const targetElement = document.getElementById(sectionId);
        
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }


    return (
        <>
            <button
                className={className}
                onClick={() => handleScroll(href)}
            >
                {children}
            </button>
        </>
    );
}

export default ScrollToSection;
