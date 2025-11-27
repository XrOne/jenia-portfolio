import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PrivacyPolicy: React.FC = () => {
    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />
            <div className="max-w-4xl mx-auto px-6 py-24">
                <h1 className="text-4xl font-black mb-8">Privacy Policy</h1>
                <div className="space-y-6 text-gray-300 leading-relaxed">
                    <p className="text-sm text-gray-500">Last updated: November 27, 2024</p>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
                        <p>
                            JENIAL is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
                        </p>
                        <p className="mt-2">We collect minimal information:</p>
                        <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                            <li>Usage data (pages visited, time spent on site) through analytics</li>
                            <li>Local storage data for user preferences (e.g., consent acknowledgment)</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
                        <p>We use the information we collect to:</p>
                        <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                            <li>Improve our website and user experience</li>
                            <li>Understand how visitors use our website</li>
                            <li>Remember your preferences for future visits</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">3. Cookies and Local Storage</h2>
                        <p>
                            We use browser local storage to remember your consent preferences. This data is stored locally on your device and is not transmitted to our servers.
                        </p>
                        <p className="mt-2">
                            You can clear this data at any time through your browser settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">4. Third-Party Services</h2>
                        <p>
                            Our website may contain links to third-party websites or services that are not operated by us. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">5. Data Security</h2>
                        <p>
                            We implement appropriate technical and organizational security measures to protect your information. However, no method of transmission over the Internet is 100% secure.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">6. Children's Privacy</h2>
                        <p>
                            Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from children under 13.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">7. Changes to This Privacy Policy</h2>
                        <p>
                            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">8. Contact Us</h2>
                        <p>
                            If you have any questions about this Privacy Policy, please contact us through the website.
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
