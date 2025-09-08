import React from 'react';

const Section = ({ title, children }) => {
    return (
        <section className="py-12 px-8">
            <h2 className="text-2xl font-semibold mb-6 text-center dark:text-white">{title}</h2>
            {children}
        </section>
    );
}

export default Section;