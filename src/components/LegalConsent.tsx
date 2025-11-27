import React, { useState, useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';

export const LegalConsent: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isChecked, setIsChecked] = useState(false);

    useEffect(() => {
        const hasConsented = localStorage.getItem('legal_consent_accepted');
        if (!hasConsented) {
            setIsOpen(true);
        }
    }, []);

    const handleContinue = () => {
        if (isChecked) {
            localStorage.setItem('legal_consent_accepted', 'true');
            setIsOpen(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95 duration-300">
                <div className="flex flex-col items-center text-center mb-8">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-600/20">
                        <ShieldCheck className="text-white" size={28} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Legal consent</h2>
                    <p className="text-gray-500 text-sm">
                        Please read and accept the terms to continue
                    </p>
                </div>

                <div className="space-y-6">
                    <label className="flex items-start gap-3 cursor-pointer group">
                        <div className="relative flex items-center">
                            <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) => setIsChecked(e.target.checked)}
                                className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-gray-300 shadow-sm transition-all checked:border-blue-600 checked:bg-blue-600 hover:border-blue-400"
                            />
                            <svg
                                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M10 3L4.5 8.5L2 6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <span className="text-sm text-gray-600 leading-tight group-hover:text-gray-900 transition-colors">
                            I agree to the{' '}
                            <a href="#" className="text-blue-600 hover:underline font-medium">Terms of Service</a>
                            {' '}and{' '}
                            <a href="#" className="text-blue-600 hover:underline font-medium">Privacy Policy</a>
                        </span>
                    </label>

                    <button
                        onClick={handleContinue}
                        disabled={!isChecked}
                        className="w-full bg-black text-white font-medium py-3 rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
                    >
                        Continue
                    </button>

                    <div className="text-center">
                        <span className="text-xs text-gray-400">
                            Already have an account? <a href="/admin" className="text-gray-900 font-medium hover:underline">Sign in</a>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
