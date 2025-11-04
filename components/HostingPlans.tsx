import React from 'react';
import { HostingPlan } from '../types';

const arkPlans: HostingPlan[] = [
  {
    name: 'Starter ARK',
    price: '$14.99',
    period: 'month',
    features: [
      '10 Player Slots',
      'Basic DDoS Protection',
      'SSD Storage',
      'Automated Backups',
    ],
    isPopular: false,
  },
  {
    name: 'Advanced ARK',
    price: '$24.99',
    period: 'month',
    features: [
      '50 Player Slots',
      'Advanced DDoS Protection',
      'NVMe Storage',
      'Priority Support',
    ],
    isPopular: true,
  },
];

const minecraftPlans: HostingPlan[] = [
    {
    name: 'Creeper Plan',
    price: '$9.99',
    period: 'month',
    features: [
      '2GB RAM',
      '20 Player Slots',
      'Basic DDoS Protection',
      'Plugin Support',
    ],
    isPopular: false,
  },
  {
    name: 'Enderman Plan',
    price: '$19.99',
    period: 'month',
    features: [
      '4GB RAM',
      '60 Player Slots',
      'Advanced DDoS Protection',
      'Modpack Support',
    ],
    isPopular: true,
  },
  {
    name: 'Warden Plan',
    price: '$39.99',
    period: 'month',
    features: [
      '8GB RAM',
      'Unlimited Players',
      'Enterprise DDoS Protection',
      'Dedicated IP Address',
    ],
    isPopular: false,
  },
]

const PlanCard: React.FC<{ plan: HostingPlan }> = ({ plan }) => (
  <div className={`relative bg-card-bg-solid border rounded-2xl p-8 flex flex-col h-full ${plan.isPopular ? 'border-2 border-accent-purple' : 'border-white/10'}`}>
    {plan.isPopular && (
      <div className="absolute top-0 right-6 -translate-y-1/2 bg-accent-purple text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
        POPULAR
      </div>
    )}
    <h3 className="text-xl font-bold">{plan.name}</h3>
    <p className="mt-4 text-white">
      <span className="text-5xl font-extrabold">{plan.price}</span>
      <span className="text-gray-400 text-lg"> / month</span>
    </p>
    <ul className="mt-8 space-y-4 text-gray-300 flex-grow">
      {plan.features.map((feature, index) => (
        <li key={index} className="flex items-center space-x-3">
          <i className="fa-solid fa-check text-accent-purple"></i>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full mt-8 py-3 px-6 font-bold rounded-lg transition-all duration-300 text-white ${plan.isPopular ? 'bg-gradient-to-r from-accent-purple to-indigo-600 hover:opacity-90' : 'bg-gray-900/80 text-gray-400'}`}>
      Go to Web Page
    </button>
  </div>
);

interface HostingPlansProps {
  selectedGame: 'ark' | 'minecraft';
  setSelectedGame: (game: 'ark' | 'minecraft') => void;
}

const HostingPlans: React.FC<HostingPlansProps> = ({ selectedGame, setSelectedGame }) => {
  const plans = selectedGame === 'ark' ? arkPlans : minecraftPlans;

  return (
    <section className="py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold">Find the Perfect Hosting Plan</h2>
          <p className="mt-4 text-gray-300">
            Choose a plan that fits your needs. All plans are scalable and packed with features to give you the best gaming experience.
          </p>
        </div>
        <div className="relative h-64 md:h-full flex items-center justify-center min-h-[250px]">
             <img 
                src="/images/minecraft-character.jpg" 
                alt="Minecraft Character" 
                className={`absolute transition-all duration-500 ease-in-out w-full max-w-[200px] object-contain animate-float ${selectedGame === 'minecraft' ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-90'}`} 
            />
            <img 
                src="/images/ark-survivor-raptor.jpg" 
                alt="ARK Survivor on a Raptor" 
                className={`absolute transition-all duration-500 ease-in-out w-full max-w-xs object-contain animate-float ${selectedGame === 'ark' ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-90'}`}
            />
        </div>
      </div>

      <div className="my-10 flex justify-center items-center p-1 rounded-lg bg-card-bg-solid border border-white/10 w-fit mx-auto">
        <button 
          onClick={() => setSelectedGame('ark')}
          className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${selectedGame === 'ark' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' : 'text-gray-300 hover:bg-white/5'}`}
        >
          ARK: Survival Evolved
        </button>
        <button 
          onClick={() => setSelectedGame('minecraft')}
          className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${selectedGame === 'minecraft' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' : 'text-gray-300 hover:bg-white/5'}`}
        >
          Minecraft
        </button>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-2 ${selectedGame === 'ark' ? 'max-w-4xl' : 'lg:grid-cols-3 max-w-7xl'} mx-auto gap-8`}>
        {plans.map((plan, index) => (
          <PlanCard key={index} plan={plan} />
        ))}
      </div>
    </section>
  );
};

export default HostingPlans;