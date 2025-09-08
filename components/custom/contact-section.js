import React from 'react';

const ContactSection = ({profile}) => {
    return (
        <div>
            <div className="max-w-md mx-auto text-center min-h-[50svh] flex flex-col justify-center">
                <p className="mb-2 text-gray-700 dark:text-gray-300"><strong>Email:</strong> {profile.contact.email}</p>
                <p className="mb-2 text-gray-700 dark:text-gray-300"><strong>Telepon:</strong> {profile.contact.phone}</p>
                <p className="mb-2 text-gray-700 dark:text-gray-300"><strong>Alamat:</strong> {profile.contact.address}</p>
            </div>
        </div>
    );
}

export default ContactSection;
