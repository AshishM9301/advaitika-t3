import React from 'react'
import { LuNetwork, LuUsers, LuShield, LuZap } from "react-icons/lu";

const features = [
    {
        id: 1,
        title: "Advanced Network Solutions",
        description: "Cutting-edge wireless communication systems for mission-critical operations",
        icon: <LuNetwork />
    },
    {
        id: 2,
        title: "Reliable & Secure",
        description: "Industrial-grade security and reliability for demanding environments",
        icon: <LuShield />
    },
    {
        id: 3,
        title: "Real-time Monitoring",
        description: "SCADA, telemetry, and IoT systems for instant operational insights",
        icon: <LuZap />
    },
    {
        title: "Expert Support",
        description: "Fast, efficient support from our team of well-trained experts",
        icon: <LuUsers />
    }
]

type Props = object

const WhyChooseUsSection = (_props: Props) => {
    return (
        <section className="px-4 py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                        Why Choose <span className="text-blue-600">Us</span>
                    </h2>
                    <p className="mt-4 text-base text-slate-600 md:text-lg max-w-2xl mx-auto">
                        We ensure unparalleled reliability and efficiency in even the most demanding environments
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-lg shadow-md card-hover transition-shadow duration-300 flex flex-col items-start"
                        >
                            <div className="text-4xl mb-4 bg-blue-200 text-blue-600 rounded-md p-2 flex">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-slate-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUsSection
