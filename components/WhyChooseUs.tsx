
import React from 'react';

const whyChooseUsData = [
    {
        iconClass: 'fa-solid fa-globe',
        title: 'Global Locations',
        description: 'Host your server close to you and your players with our strategically located data centers for the lowest latency.',
    },
    {
        iconClass: 'fa-solid fa-headset',
        title: '24/7 Expert Support',
        description: 'Our dedicated support team is available around the clock to assist you with any questions or issues.',
    },
    {
        iconClass: 'fa-solid fa-server',
        title: 'Powerful Hardware',
        description: 'We use the latest generation of enterprise-grade hardware to ensure maximum performance and reliability.',
    },
    {
        iconClass: 'fa-solid fa-bolt-lightning',
        title: 'Instant Setup',
        description: 'Your game server will be automatically provisioned and ready to play within minutes of your order.',
    },
];

const WhyChooseUsCard: React.FC<{ item: typeof whyChooseUsData[0] }> = ({ item }) => (
    <div className="bg-card-bg-solid/80 backdrop-blur-sm border border-white/10 rounded-xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:border-purple-500/50">
        <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-purple-600/20 rounded-lg text-purple-400 text-2xl">
                <i className={item.iconClass}></i>
            </div>
            <div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-gray-400">{item.description}</p>
            </div>
        </div>
    </div>
);


const WhyChooseUs: React.FC = () => {
    return (
        <section className="py-16 md:py-24 relative">
            <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: `url('/images/network-background.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Left Column: Text and Image */}
                <div className="text-center md:text-left">
                    <h2 className="text-4xl md:text-5xl font-bold">Why Choose Code One Hosting?</h2>
                    <p className="mt-4 text-gray-300 text-lg">
                        We are committed to providing the best hosting experience with unbeatable performance, reliability, and support.
                    </p>
                    <div className="mt-10 flex justify-center md:justify-start">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                            <img 
                                src="/images/server-infrastructure.jpg" 
                                alt="High-tech server core" 
                                className="relative w-full max-w-sm animate-float"
                            />
                        </div>
                    </div>
                </div>

                {/* Right Column: Feature Cards */}
                <div className="grid grid-cols-1 gap-6 lg:gap-8">
                    {whyChooseUsData.map((item, index) => (
                        <WhyChooseUsCard key={index} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;