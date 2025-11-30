import React from 'react';
import { MFAEnrollment } from '../../components/MFAEnrollment';

export const AdminSettings: React.FC = () => {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Paramètres</h1>

            <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                <h2 className="text-xl font-bold mb-4">Sécurité</h2>
                <MFAEnrollment onEnrolled={() => { }} />
            </div>
        </div>
    );
};
