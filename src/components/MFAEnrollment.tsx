import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import QRCode from 'qrcode';
import { Shield, ShieldCheck, AlertTriangle, Loader2 } from 'lucide-react';

interface MFAEnrollmentProps {
    onEnrolled: () => void;
}

export const MFAEnrollment: React.FC<MFAEnrollmentProps> = ({ onEnrolled }) => {
    const [loading, setLoading] = useState(false);
    const [factorId, setFactorId] = useState('');
    const [qrCode, setQrCode] = useState('');
    const [secret, setSecret] = useState('');
    const [verifyCode, setVerifyCode] = useState('');
    const [error, setError] = useState('');
    const [step, setStep] = useState<'initial' | 'qr' | 'success'>('initial');

    const startEnrollment = async () => {
        setLoading(true);
        setError('');
        try {
            const { data, error } = await supabase.auth.mfa.enroll({
                factorType: 'totp'
            });

            if (error) throw error;

            setFactorId(data.id);
            setSecret(data.totp.secret);

            // Generate QR Code
            const qr = await QRCode.toDataURL(data.totp.uri);
            setQrCode(qr);
            setStep('qr');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async () => {
        setLoading(true);
        setError('');
        try {
            const { data, error } = await supabase.auth.mfa.challengeAndVerify({
                factorId,
                code: verifyCode
            });

            if (error) throw error;

            setStep('success');
            setTimeout(() => {
                onEnrolled();
            }, 2000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleUnenroll = async () => {
        if (!confirm("Êtes-vous sûr de vouloir désactiver la double authentification ? Votre compte sera moins sécurisé.")) return;

        setLoading(true);
        try {
            const { data: factors } = await supabase.auth.mfa.listFactors();
            const totpFactor = factors?.totp[0];

            if (totpFactor) {
                await supabase.auth.mfa.unenroll({ factorId: totpFactor.id });
                alert("2FA désactivé avec succès.");
                window.location.reload();
            }
        } catch (err: any) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (step === 'initial') {
        return (
            <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-lg">
                        <Shield size={24} className="text-blue-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-2">Double Authentification (2FA)</h3>
                        <p className="text-gray-400 text-sm mb-4">
                            Sécurisez votre compte administrateur en ajoutant une seconde étape de validation via une application d'authentification (Google Authenticator, Authy, etc.).
                        </p>
                        <button
                            onClick={startEnrollment}
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white font-medium flex items-center gap-2"
                        >
                            {loading && <Loader2 size={16} className="animate-spin" />}
                            Activer le 2FA
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (step === 'qr') {
        return (
            <div className="p-6 bg-neutral-900 rounded-xl border border-white/10 max-w-md mx-auto">
                <h3 className="text-xl font-bold text-white mb-4 text-center">Configuration 2FA</h3>

                <div className="bg-white p-4 rounded-lg mb-6 flex justify-center">
                    {qrCode && <img src={qrCode} alt="QR Code" className="w-48 h-48" />}
                </div>

                <div className="space-y-4">
                    <div className="text-center">
                        <p className="text-sm text-gray-400 mb-2">Scannez le QR code avec votre application d'authentification.</p>
                        <p className="text-xs text-gray-500 font-mono bg-black/50 p-2 rounded break-all">
                            Secret: {secret}
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-300">Code de vérification</label>
                        <input
                            type="text"
                            placeholder="000000"
                            maxLength={6}
                            value={verifyCode}
                            onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, ''))}
                            className="w-full bg-black border border-white/20 rounded px-4 py-3 text-white text-center text-xl tracking-widest"
                        />
                    </div>

                    {error && (
                        <div className="p-3 bg-red-500/20 border border-red-500/50 rounded text-red-200 text-sm flex items-center gap-2">
                            <AlertTriangle size={16} />
                            {error}
                        </div>
                    )}

                    <div className="flex gap-3">
                        <button
                            onClick={() => setStep('initial')}
                            className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={handleVerify}
                            disabled={loading || verifyCode.length !== 6}
                            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 rounded text-white font-medium flex items-center justify-center gap-2"
                        >
                            {loading ? <Loader2 size={16} className="animate-spin" /> : 'Vérifier'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
            <div className="inline-flex p-4 bg-green-500/20 rounded-full mb-4">
                <ShieldCheck size={32} className="text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">2FA Activé avec succès !</h3>
            <p className="text-gray-400">Votre compte est maintenant sécurisé.</p>
        </div>
    );
};
