import React, { useState } from 'react';
import { IconArrowRight } from './Icons.tsx';

const Footer: React.FC = () => {
    const [email, setEmail] = useState('');

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            alert(`Thank you for subscribing with ${email}!`);
            setEmail('');
        }
    };

    const FooterColumn: React.FC<{ title: string; links: string[] }> = ({ title, links }) => (
        <div>
            <h3 className="text-xs font-bold tracking-wider uppercase text-gray-900">{title}</h3>
            <ul className="mt-4 space-y-3">
                {links.map(link => (
                    <li key={link}>
                        <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                            {link}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    <FooterColumn title="Account" links={['Manage Account', 'Sign Up', 'Redeem a Gift Card']} />
                    <FooterColumn title="Company" links={['About', 'Environmental Initiatives', 'DEI', 'Careers', 'Accessibility']} />
                    <FooterColumn title="Get Help" links={['Help Center', 'Live Chat', 'Return Policy', 'Shipping Info', 'Bulk Orders']} />
                    <FooterColumn title="Connect" links={['Instagram', 'TikTok', 'YouTube', 'Pinterest', 'Affiliates', 'Our Stores']} />

                    <div className="col-span-2 md:col-span-1">
                        <h3 className="text-sm text-gray-900">Sign up to receive 20% off your first order.</h3>
                        <form onSubmit={handleSubscribe} className="mt-4 flex items-center">
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input
                                type="email"
                                id="email-address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                                className="appearance-none min-w-0 w-full bg-white border border-gray-300 py-2 px-4 text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
                                placeholder="Email Address"
                            />
                            <button
                                type="submit"
                                className="flex-shrink-0 bg-black p-3 text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
                                aria-label="Subscribe"
                            >
                                <IconArrowRight className="w-5 h-5" />
                            </button>
                        </form>
                        <p className="mt-4 text-xs text-gray-500">
                            By providing your email, you agree to receive marketing emails and accept our <a href="#" className="underline">Privacy Policy</a> and <a href="#" className="underline">Terms</a>.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
