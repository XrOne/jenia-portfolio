import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

export const AdminLogin: React.FC = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // MFA State
    const [mfaRequired, setMfaRequired] = useState(false);
    const [mfaCode, setMfaCode] = useState('');
    const [mfaChallengeId, setMfaChallengeId] = useState('');
    const [mfaFactorId, setMfaFactorId] = useState('');

    useEffect(() => {
        checkUser();
    }, []);

    async function checkUser() {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
            navigate('/admin/dashboard');
        }
        setLoading(false);
    }

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) throw error;

            // Check MFA
            const { data: mfaData, error: mfaError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
            if (mfaError) throw mfaError;

            if (mfaData.nextLevel === 'aal2' && mfaData.currentLevel !== 'aal2') {
                setMfaRequired(true);
                const { data: factors } = await supabase.auth.mfa.listFactors();

                if (!factors || !factors.totp || factors.totp.length === 0) {
                    throw new Error("MFA requis mais non configuré.");
                }

                const totpFactor = factors.totp[0];
                setMfaFactorId(totpFactor.id);

                const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: totpFactor.id });
                if (challengeError) throw challengeError;

                setMfaChallengeId(challenge.id);
                setLoading(false);
            } else {
                navigate('/admin/dashboard');
            }
        } catch (err: any) {
            setError(err.message);
            setLoading(false);
        }
    }

    async function handleMfaVerify(e?: React.FormEvent) {
        if (e) e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { error } = await supabase.auth.mfa.verify({
                factorId: mfaFactorId,
                challengeId: mfaChallengeId,
                code: mfaCode
            });

            if (error) throw error;
            navigate('/admin/dashboard');
        } catch (err: any) {
            setError(err.message);
            setLoading(false);
        }
    }

    // Auto-submit MFA
    useEffect(() => {
        if (mfaCode.length === 6) {
            handleMfaVerify();
        }
    }, [mfaCode]);

    if (loading && !mfaRequired && !email) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>;

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[100px]" />
            </div>

            <div className="w-full max-w-md bg-neutral-900/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 relative z-10 shadow-2xl">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                        <Lock className="text-white" size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-white">Admin Access</h1>
                    <p className="text-gray-400 text-sm mt-2">Secure gateway for Jenia Portfolio</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                {!mfaRequired ? (
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Email</label>
                            <input
                                type="email"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all outline-none"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Password</label>
                            <input
                                type="password"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all outline-none"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button
                            disabled={loading}
                            className="w-full bg-white text-black hover:bg-gray-200 py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2 mt-2"
                        >
                            {loading ? 'Checking...' : (
                                <>
                                    Se connecter <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleMfaVerify} className="space-y-6">
                        <div className="text-center">
                            <p className="text-gray-300 text-sm mb-4">
                                Authentification à deux facteurs requise.<br />
                                Ouvrez votre application <strong>Google Authenticator</strong>.
                            </p>
                            <input
                                type="text"
                                placeholder="000 000"
                                maxLength={6}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-4 text-white text-center text-3xl tracking-[0.5em] font-mono focus:border-cyan-500 outline-none"
                                value={mfaCode}
                                onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                                required
                                autoFocus
                            />
                        </div>
                        <button
                            disabled={loading}
                            className="w-full bg-cyan-500 hover:bg-cyan-400 text-white py-3 rounded-lg font-bold transition-colors shadow-lg shadow-cyan-500/20"
                        >
                            {loading ? 'Vérification...' : 'Valider'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setMfaRequired(false)}
                            className="w-full text-gray-500 hover:text-white text-sm transition-colors"
                        >
                            Retour à la connexion
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};
