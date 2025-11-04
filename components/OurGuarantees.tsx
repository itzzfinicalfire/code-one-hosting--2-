
import React from 'react';

const guarantees = [
    {
        iconClass: 'fa-solid fa-tower-broadcast',
        title: '99.9% Uptime Guarantee',
        description: 'We guarantee your server will be available 99.9% of the time, ensuring uninterrupted gameplay for your community.'
    },
    {
        iconClass: 'fa-solid fa-headset',
        title: '24/7 Expert Support',
        description: 'Our dedicated support team is available around the clock to assist you with any questions or issues, big or small.'
    },
    {
        iconClass: 'fa-solid fa-shield-halved',
        title: 'Top-Tier Security',
        description: 'Benefit from our enterprise-grade DDoS protection and robust security measures to keep your server safe from threats.'
    }
];

const GuaranteeCard: React.FC<{ item: typeof guarantees[0] }> = ({ item }) => (
    <div className="bg-card-bg-solid/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center transition-all duration-300 transform hover:-translate-y-1 hover:border-purple-500/50 group">
        <div className="flex justify-center mb-4">
            <div className="w-16 h-16 flex items-center justify-center bg-purple-600/20 rounded-lg text-purple-300 text-3xl transition-all duration-300 group-hover:bg-purple-600/40 group-hover:text-white">
                <i className={item.iconClass}></i>
            </div>
        </div>
        <h3 className="text-xl font-bold text-white">{item.title}</h3>
        <p className="mt-2 text-gray-400">{item.description}</p>
    </div>
);

const OurGuarantees: React.FC = () => {
    return (
        <section className="py-16 md:py-24 relative overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-10">
                <img src="/images/network-background.jpg" alt="Abstract network background" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#101123] to-transparent z-0"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold">Our Commitment to You</h2>
                    <p className="mt-4 text-gray-300 text-lg">
                        We stand by our service. These are the promises we make to every single one of our clients.
                    </p>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {guarantees.map((item, index) => (
                        <GuaranteeCard key={index} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurGuarantees;