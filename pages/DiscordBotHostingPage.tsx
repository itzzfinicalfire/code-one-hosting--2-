import React, { useState } from 'react';
import AdvancedFeatures from '../components/AdvancedFeatures';
import FAQ from '../components/FAQ';
import JoinDiscord from '../components/JoinDiscord';

// --- DATA ---
const budgetPlans = [
    {
        name: 'Starter',
        isPopular: false,
        price: 350,
        specs: {
            cpu: '1 vCPU',
            ram: '512 MB',
            storage: '5 GB',
            bandwidth: 'Unlimited'
        }
    },
    {
        name: 'Basic',
        isPopular: true,
        price: 700,
        specs: {
            cpu: '1 vCPU',
            ram: '1 GB',
            storage: '10 GB',
            bandwidth: 'Unlimited'
        }
    },
    {
        name: 'Standard',
        isPopular: false,
        price: 1400,
        specs: {
            cpu: '2 vCPU',
            ram: '2 GB',
            storage: '20 GB',
            bandwidth: 'Unlimited'
        }
    }
];

const premiumPlans = [
    {
        name: 'Pro',
        isPopular: false,
        price: 2800,
        specs: {
            cpu: '2 vCPU',
            ram: '4 GB',
            storage: '40 GB',
            bandwidth: 'Unlimited'
        }
    },
    {
        name: 'Elite',
        isPopular: true,
        price: 5600,
        specs: {
            cpu: '4 vCPU',
            ram: '8 GB',
            storage: '80 GB',
            bandwidth: 'Unlimited'
        }
    },
    {
        name: 'Ultimate',
        isPopular: false,
        price: 11200,
        specs: {
            cpu: '4 vCPU',
            ram: '16 GB',
            storage: '160 GB',
            bandwidth: 'Unlimited'
        }
    }
];

// --- COMPONENTS ---
const PlanCard: React.FC<{ plan: typeof budgetPlans[0] }> = ({ plan }) => {
    const SpecItem: React.FC<{ icon: string, label: string, value: string }> = ({ icon, label, value }) => (
        <div className="flex items-start space-x-3">
            <i className={`fa-solid ${icon} text-green-400/70 w-5 text-center pt-1`}></i>
            <div>
                <p className="text-xs text-gray-400">{label}</p>
                <p className="font-bold text-white">{value}</p>
            </div>
        </div>
    );
    return (
        <div className={`relative bg-gradient-to-br from-card-bg-solid to-gray-900/50 rounded-xl p-6 border-2 transition-all duration-300 flex flex-col group ${plan.isPopular ? 'border-brand-green animate-pulse-glow' : 'border-gray-800 hover:border-brand-green/50 hover:-translate-y-1'}`}>
            {plan.isPopular && (
                <div className="absolute -top-3 right-5 text-black bg-brand-green text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-brand-green/20">
                    Popular
                </div>
            )}
            <div className="flex items-center space-x-4 mb-6">
                 <div className="w-12 h-12 flex items-center justify-center bg-green-900/50 rounded-lg">
                    <i className="fa-brands fa-node-js text-3xl text-green-400"></i>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                    <p className="text-gray-400">Discord Bot</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6 flex-grow">
                <SpecItem icon="fa-microchip" label="Shared CPU" value={plan.specs.cpu} />
                <SpecItem icon="fa-memory" label="DDR4 RAM" value={plan.specs.ram} />
                <SpecItem icon="fa-hard-drive" label="SSD Storage" value={plan.specs.storage} />
                <SpecItem icon="fa-wifi" label="Bandwidth" value={plan.specs.bandwidth} />
            </div>

            <div className="my-4 text-center">
                <p className="text-gray-400 text-sm">Starting at</p>
                <p className="text-3xl font-extrabold text-white">
                    LKR {plan.price}
                    <span className="text-base font-medium text-gray-400">/mo</span>
                </p>
            </div>

            <button className={`w-full mt-auto py-3 px-6 font-bold rounded-lg transition-all duration-300 ${plan.isPopular ? 'bg-brand-green text-black hover:bg-green-400' : 'bg-white/10 text-white hover:bg-white/20'}`}>
              Get Started
            </button>
        </div>
    );
}

const Background = () => (
    <div className="absolute inset-0 z-0 overflow-hidden bg-dark-bg">
        <div className="absolute inset-0 animate-aurora opacity-50" style={{
            background: 'linear-gradient(125deg, rgba(34, 197, 94, 0.15) 0%, rgba(13, 14, 27, 0) 25%, rgba(167, 85, 247, 0.1) 50%, rgba(13, 14, 27, 0) 75%, rgba(34, 197, 94, 0.15) 100%)',
            backgroundSize: '400% 400%',
        }}></div>
        <div 
            className="absolute inset-[-50%] animate-drift"
            style={{
                backgroundImage: 'radial-gradient(circle, rgba(34, 197, 94, 0.12) 1px, transparent 1px)',
                backgroundSize: '2.5rem 2.5rem',
                animationDuration: '70s',
            }}
        ></div>
        <div 
            className="absolute inset-[-50%] animate-drift"
            style={{
                backgroundImage: 'radial-gradient(circle, rgba(167, 85, 247, 0.1) 1px, transparent 1px)',
                backgroundSize: '3.5rem 3.5rem',
                animationDirection: 'reverse',
                animationDuration: '80s',
            }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg/50 to-dark-bg"></div>
    </div>
);


const DiscordBotHostingPage: React.FC = () => {
    const [planType, setPlanType] = useState<'budget' | 'premium'>('budget');
    const plans = planType === 'budget' ? budgetPlans : premiumPlans;

    return (
        <>
            <div className="py-16 md:py-24 relative overflow-hidden">
                {/* Background elements */}
                <div className="absolute inset-0 z-0">
                    <Background />
                    <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-green-500/10 rounded-full blur-3xl animate-[pulse_8s_ease-in-out_infinite]"></div>
                    <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-purple-500/10 rounded-full blur-3xl animate-[pulse_8s_ease-in-out_infinite_4s]"></div>

                    {/* Floating icons */}
                    <i className="fa-brands fa-node-js absolute top-[10%] left-[15%] text-7xl text-white/5 animate-[subtle-bob_12s_ease-in-out_infinite]"></i>
                    <i className="fa-brands fa-discord absolute top-[20%] right-[10%] text-8xl text-white/5 animate-[subtle-bob_10s_ease-in-out_infinite_1s]"></i>
                    <i className="fa-solid fa-code absolute bottom-[15%] left-[25%] text-6xl text-white/5 animate-[subtle-bob_14s_ease-in-out_infinite_2s]"></i>
                    <i className="fa-solid fa-database absolute bottom-[25%] right-[20%] text-5xl text-white/5 animate-[subtle-bob_11s_ease-in-out_infinite_3s]"></i>
                </div>
                 
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between md:items-start mb-12">
                        <div className="flex-1 text-center md:text-left">
                             <div className="inline-flex items-center space-x-2 bg-brand-green-dark-bg border border-brand-green/50 text-green-300 font-semibold px-4 py-2 rounded-full mb-6">
                               <i className="fa-brands fa-discord"></i>
                               <span>Discord Bot Hosting</span>
                            </div>
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
                                Discord Bot <span className="relative inline-block">
                                    <span className="text-brand-green">Hosting</span>
                                    <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 100 6" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" >
                                        <path d="M1 4.25s12.5-4.5 35.5-2.5 30 4 58 0" stroke="#22C55E" strokeWidth="2" fill="none" strokeLinecap="round" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto md:mx-0">
                                Reliable and affordable Discord bot hosting with 24/7 uptime, Node.js support, and easy deployment. Perfect for developers and communities.
                            </p>
                        </div>
                        <div className="mt-6 md:mt-0 self-center md:self-auto">
                            <div className="bg-card-bg-solid border border-gray-700 rounded-lg px-4 py-3 flex items-center space-x-3">
                                <span>LKR Sri Lanka</span>
                                <i className="fa-solid fa-chevron-down text-xs text-gray-400"></i>
                            </div>
                        </div>
                    </div>

                    {/* Steps */}
                    <div className="space-y-12">
                        <section>
                            <h2 className="text-lg font-semibold mb-4 text-gray-300">1. Plan Type</h2>
                             <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                <button onClick={() => setPlanType('budget')} className={`flex items-center space-x-3 px-6 py-3 rounded-lg border-2 transition-all duration-300 font-semibold ${planType === 'budget' ? 'bg-brand-green text-black border-brand-green' : 'bg-card-bg-solid border-gray-800 text-gray-300 hover:border-gray-600'}`}>
                                    <i className="fa-brands fa-node-js"></i>
                                    <span>Budget Plans</span>
                                </button>
                                <button onClick={() => setPlanType('premium')} className={`flex items-center space-x-3 px-6 py-3 rounded-lg border-2 transition-all duration-300 font-semibold ${planType === 'premium' ? 'bg-brand-green text-black border-brand-green' : 'bg-card-bg-solid border-gray-800 text-gray-300 hover:border-gray-600'}`}>
                                     <i className="fa-brands fa-node-js"></i>
                                    <span>Premium Plans</span>
                                </button>
                             </div>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold mb-4 text-gray-300">2. Choose Plan</h2>
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {plans.map(plan => <PlanCard key={plan.name} plan={plan} />)}
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            {/* Custom Bot Section */}
            <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="relative bg-card-bg-solid border border-white/10 rounded-xl p-8 md:p-12 overflow-hidden group">
                     <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-gradient-to-tr from-purple-600/10 to-indigo-600/10 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-125"></div>
                     <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                         <div>
                             <h2 className="text-3xl md:text-4xl font-bold">
                                 Need a <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Custom Bot?</span>
                             </h2>
                             <p className="text-gray-300 mt-4 max-w-lg">
                                 Have a unique idea? Our expert developers can build a custom Discord bot tailored to your community's specific needs. From moderation to complex game integrations, we bring your vision to life.
                             </p>
                             <button className="mt-8 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center space-x-2 hover:opacity-90 transition-opacity transform hover:scale-105">
                                 <span>Get a Quote</span>
                                 <i className="fa-solid fa-arrow-right"></i>
                             </button>
                         </div>
                         <div className="hidden md:flex justify-center items-center">
                            <div className="relative w-52 h-52 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg animate-[subtle-bob_8s_ease-in-out_infinite]"></div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 bg-card-bg-solid/80 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl">
                                    <i className="fa-solid fa-robot text-7xl text-purple-300"></i>
                                </div>
                                <div className="absolute -top-4 -left-4 p-3 bg-card-bg-solid rounded-xl border border-white/10 shadow-lg animate-[subtle-bob_8s_ease-in-out_infinite_1s]">
                                    <i className="fa-solid fa-code text-3xl text-indigo-300"></i>
                                </div>
                                <div className="absolute -bottom-4 -right-4 p-3 bg-card-bg-solid rounded-xl border border-white/10 shadow-lg animate-[subtle-bob_8s_ease-in-out_infinite_2s]">
                                    <i className="fa-solid fa-cubes text-3xl text-green-300"></i>
                                </div>
                            </div>
                         </div>
                     </div>
                 </div>
            </section>


            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <AdvancedFeatures />
                 <FAQ />
                 <JoinDiscord />
            </div>
        </>
    );
};

export default DiscordBotHostingPage;