import React, { useState } from 'react';
import AdvancedFeatures from '../components/AdvancedFeatures';
import FAQ from '../components/FAQ';
import JoinDiscord from '../components/JoinDiscord';

// --- DATA ---
const sharedHostingPlans = [
    {
        name: 'Starter',
        isPopular: false,
        price: 450,
        specs: {
            websites: '1 Website',
            storage: '10 GB NVMe',
            transfer: '100 GB',
            email: '5 Accounts'
        }
    },
    {
        name: 'Developer',
        isPopular: true,
        price: 900,
        specs: {
            websites: '5 Websites',
            storage: '25 GB NVMe',
            transfer: '250 GB',
            email: '20 Accounts'
        }
    },
    {
        name: 'Business',
        isPopular: false,
        price: 1800,
        specs: {
            websites: 'Unlimited Websites',
            storage: '50 GB NVMe',
            transfer: '500 GB',
            email: 'Unlimited Accounts'
        }
    }
];

const businessHostingPlans = [
    {
        name: 'Business Starter',
        isPopular: false,
        price: 3600,
        specs: {
            websites: 'Unlimited Websites',
            storage: '100 GB NVMe',
            transfer: '1 TB',
            email: 'Unlimited Accounts'
        }
    },
    {
        name: 'Business Pro',
        isPopular: true,
        price: 7200,
        specs: {
            websites: 'Unlimited Websites',
            storage: '200 GB NVMe',
            transfer: 'Unlimited',
            email: 'Unlimited Accounts'
        }
    },
    {
        name: 'Business Elite',
        isPopular: false,
        price: 14400,
        specs: {
            websites: 'Unlimited Websites',
            storage: '400 GB NVMe',
            transfer: 'Unlimited',
            email: 'Unlimited Accounts'
        }
    }
];

const webHostingFeatures = [
  {
    icon: 'fa-solid fa-bolt',
    title: 'Blazing-Fast NVMe SSD',
    description: 'Experience superior website speed and performance with our modern NVMe SSD storage, included in all plans.'
  },
  {
    icon: 'fa-solid fa-lock',
    title: 'Free SSL Certificates',
    description: 'Secure your website and gain visitor trust with a free Let\'s Encrypt SSL certificate, automatically installed and renewed.'
  },
  {
    icon: 'fa-brands fa-wordpress',
    title: 'One-Click WordPress Install',
    description: 'Launch your WordPress site in seconds with our simple one-click installer, available in our control panel.'
  }
];


// --- COMPONENTS ---
const PlanCard: React.FC<{ plan: typeof sharedHostingPlans[0] }> = ({ plan }) => {
    const SpecItem: React.FC<{ icon: string, value: string }> = ({ icon, value }) => (
        <li className="flex items-center space-x-3">
            <i className={`fa-solid ${icon} text-purple-400 w-5`}></i>
            <span className="text-gray-300">{value}</span>
        </li>
    );
    return (
        <div className={`relative bg-white/5 backdrop-blur-xl border rounded-2xl p-8 flex flex-col h-full transition-all duration-300 group hover:-translate-y-1 ${plan.isPopular ? 'border-2 border-accent-purple shadow-2xl shadow-purple-900/50' : 'border-white/10 hover:border-purple-500/50'}`}>
            {plan.isPopular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent-purple text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    POPULAR
                </div>
            )}
            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
            <p className="text-gray-400">Web Hosting</p>
            
            <div className="my-6 border-t border-white/10 pt-6">
                <p className="text-5xl font-extrabold text-white">
                    LKR {plan.price}
                    <span className="text-lg font-medium text-gray-400">/mo</span>
                </p>
            </div>
            
            <ul className="space-y-4 text-gray-300 flex-grow mb-8">
                <SpecItem icon="fa-globe" value={plan.specs.websites} />
                <SpecItem icon="fa-hard-drive" value={plan.specs.storage} />
                <SpecItem icon="fa-arrow-right-arrow-left" value={`${plan.specs.transfer} Transfer`} />
                <SpecItem icon="fa-envelope" value={`${plan.specs.email}`} />
            </ul>

            <button className={`w-full mt-auto py-3 px-6 font-bold rounded-lg transition-all duration-300 text-white ${plan.isPopular ? 'bg-gradient-to-r from-accent-purple to-indigo-600 hover:opacity-90' : 'bg-white/10 hover:bg-white/20'}`}>
              Order Now
            </button>
        </div>
    );
}

const FeatureCard: React.FC<{ feature: typeof webHostingFeatures[0] }> = ({ feature }) => (
    <div className="bg-card-bg-solid border border-white/10 rounded-xl p-6 text-center transition-all duration-300 transform hover:-translate-y-1 hover:border-purple-500/50 group">
        <div className="flex justify-center mb-4">
            <div className="w-16 h-16 flex items-center justify-center bg-purple-600/20 rounded-lg text-purple-300 text-3xl transition-all duration-300 group-hover:bg-purple-600/40 group-hover:text-white">
                <i className={feature.icon}></i>
            </div>
        </div>
        <h3 className="text-xl font-bold text-white">{feature.title}</h3>
        <p className="mt-2 text-gray-400">{feature.description}</p>
    </div>
);


const WebHostingPage: React.FC = () => {
    const [planType, setPlanType] = useState<'shared' | 'business'>('shared');
    const plans = planType === 'shared' ? sharedHostingPlans : businessHostingPlans;

    return (
        <>
            <div className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-dark-bg"></div>
                    <div 
                        className="absolute inset-0 animate-background-pan"
                        style={{
                            background: 'linear-gradient(-45deg, rgba(138, 43, 226, 0.1), rgba(13, 14, 27, 0.2), rgba(99, 102, 241, 0.1), rgba(13, 14, 27, 0.2))',
                            backgroundSize: '400% 400%',
                        }}
                    ></div>
                    <div 
                        className="absolute inset-0 animate-grid-pan"
                        style={{
                            backgroundImage: `
                                linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                                linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
                            `,
                            backgroundSize: '80px 80px',
                            maskImage: 'radial-gradient(ellipse 100% 60% at 50% 100%, black 30%, transparent 100%)'
                        }}
                    ></div>
                </div>

                <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center md:text-left">
                        <div className="inline-flex items-center space-x-2 bg-badge-bg border border-purple-500/50 text-purple-300 font-semibold px-4 py-2 rounded-full mb-6">
                           <i className="fa-solid fa-server"></i>
                           <span>Web Hosting Solutions</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
                            Premium Web <span className="text-accent-purple">Hosting</span>
                        </h1>
                        <p className="mt-6 text-lg text-gray-300 max-w-xl mx-auto md:mx-0">
                            Launch your website on our ultra-fast, secure, and reliable hosting platform. Packed with features to help you succeed online.
                        </p>
                    </div>
                    <div className="relative h-64 md:h-full flex items-center justify-center min-h-[250px]">
                        <img 
                            src="/images/web-hosting-hero.jpg" 
                            alt="Server Infrastructure" 
                            className="w-full max-w-sm rounded-xl shadow-lg animate-web-hero-float object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Steps */}
                <div className="space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold mb-2 text-center text-white">Choose Your Hosting Tier</h2>
                        <p className="text-gray-400 mb-8 text-center max-w-2xl mx-auto">Start with our affordable shared plans or power up with dedicated resources on our business tier.</p>
                         <div className="flex flex-wrap justify-center gap-4">
                            <button onClick={() => setPlanType('shared')} className={`flex items-center space-x-3 pl-4 pr-6 py-3 rounded-lg border-2 transition-all duration-300 font-semibold ${planType === 'shared' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-transparent' : 'bg-card-bg-solid border-gray-800 text-gray-300 hover:border-gray-600'}`}>
                                <i className="fa-solid fa-users w-10 h-10 flex items-center justify-center text-xl"></i>
                                <span>Shared Hosting</span>
                            </button>
                            <button onClick={() => setPlanType('business')} className={`flex items-center space-x-3 pl-4 pr-6 py-3 rounded-lg border-2 transition-all duration-300 font-semibold ${planType === 'business' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-transparent' : 'bg-card-bg-solid border-gray-800 text-gray-300 hover:border-gray-600'}`}>
                                <i className="fa-solid fa-briefcase w-10 h-10 flex items-center justify-center text-xl"></i>
                                <span>Business Hosting</span>
                            </button>
                         </div>
                    </section>

                    <section>
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {plans.map(plan => <PlanCard key={plan.name} plan={plan} />)}
                        </div>
                    </section>
                </div>
                
                <section className="py-16 md:py-24">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold">Core Features Included in Every Plan</h2>
                        <p className="mt-4 text-gray-300">
                            Get the essential tools and performance features you need to build and grow your online presence, right from the start.
                        </p>
                    </div>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {webHostingFeatures.map((feature, index) => (
                            <FeatureCard key={index} feature={feature} />
                        ))}
                    </div>
                </section>


                {/* Custom Website Section */}
                <section className="py-16 md:py-24">
                    <div className="relative bg-card-bg-solid border border-white/10 rounded-xl p-8 md:p-12 overflow-hidden group">
                        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-gradient-to-tr from-purple-600/10 to-indigo-600/10 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-125"></div>
                        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold">
                                    Need a <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Custom Website?</span>
                                </h2>
                                <p className="text-gray-300 mt-4 max-w-lg">
                                    We don't just host websites, we build them too! Get a stunning, high-performance website tailored to your brand, bundled with our reliable hosting for a complete online solution.
                                </p>
                                <button className="mt-8 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center space-x-2 hover:opacity-90 transition-opacity transform hover:scale-105">
                                    <span>Get a Free Quote</span>
                                    <i className="fa-solid fa-arrow-right"></i>
                                </button>
                            </div>
                            <div className="hidden md:flex justify-center items-center">
                               <div className="relative w-60 h-60 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
                                   {/* Main Icon - Design */}
                                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 bg-card-bg-solid/80 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl animate-subtle-bob" style={{ animationDelay: '0s' }}>
                                       <i className="fa-solid fa-palette text-7xl text-purple-300"></i>
                                   </div>
                                   {/* Satellite Icon - Code */}
                                   <div className="absolute top-0 left-0 p-4 bg-card-bg-solid rounded-xl border border-white/10 shadow-lg animate-subtle-bob" style={{ animationDelay: '0.5s' }}>
                                       <i className="fa-solid fa-code text-3xl text-indigo-300"></i>
                                   </div>
                                   {/* Satellite Icon - Server */}
                                   <div className="absolute top-8 right-0 p-4 bg-card-bg-solid rounded-xl border border-white/10 shadow-lg animate-subtle-bob" style={{ animationDelay: '1s' }}>
                                       <i className="fa-solid fa-server text-3xl text-teal-300"></i>
                                   </div>
                                   {/* Satellite Icon - Launch */}
                                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 p-4 bg-card-bg-solid rounded-xl border border-white/10 shadow-lg animate-subtle-bob" style={{ animationDelay: '1.5s' }}>
                                       <i className="fa-solid fa-rocket text-3xl text-amber-300"></i>
                                   </div>
                               </div>
                            </div>
                        </div>
                    </div>
                </section>
                 <AdvancedFeatures />
                 <FAQ />
                 <JoinDiscord />
            </div>
        </>
    );
};

export default WebHostingPage;