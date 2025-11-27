import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const TermsOfService: React.FC = () => {
    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />
            <div className="max-w-4xl mx-auto px-6 py-24">
                <h1 className="text-4xl font-black mb-8">Terms of Service</h1>
                <div className="space-y-6 text-gray-300 leading-relaxed">
                    <p className="text-sm text-gray-500">Last updated: November 27, 2024</p>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                        <p>
                            By accessing and using JENIAL (the "Service"), you accept and agree to be bound by the terms and provision of this agreement.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">2. Use License</h2>
                        <p>
                            Permission is granted to temporarily view the materials (information or software) on JENIAL's website for personal, non-commercial transitory viewing only.
                        </p>
                        <p className="mt-2">This is the grant of a license, not a transfer of title, and under this license you may not:</p>
                        <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                            <li>Modify or copy the materials</li>
                            <li>Use the materials for any commercial purpose</li>
                            <li>Attempt to decompile or reverse engineer any software contained on JENIAL's website</li>
                            <li>Remove any copyright or other proprietary notations from the materials</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">3. Disclaimer</h2>
                        <p>
                            The materials on JENIAL's website are provided on an 'as is' basis. JENIAL makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">4. Limitations</h2>
                        <p>
                            In no event shall JENIAL or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on JENIAL's website.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">5. Accuracy of Materials</h2>
                        <p>
                            The materials appearing on JENIAL's website could include technical, typographical, or photographic errors. JENIAL does not warrant that any of the materials on its website are accurate, complete or current.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">6. Links</h2>
                        <p>
                            JENIAL has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by JENIAL of the site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">7. Modifications</h2>
                        <p>
                            JENIAL may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">8. Contact</h2>
                        <p>
                            If you have any questions about these Terms, please contact us through the website.
                        </p>
                    </section>
                </div>

                <div className="mt-12">
                    <a href="/" className="inline-block px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-gray-200 transition-colors">
                        Back to Home
                    </a>
                </div>
            </div>
            <Footer settings={null} />
        </div>
    );
};
