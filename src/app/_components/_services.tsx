import React from 'react'

const services = [
    {
        title: "Mining & Mineral",
        description: "Comprehensive automation and control systems for mining operations",
        icon: "⛏️"
    },
    {
        title: "Oil & Gas",
        description: "SCADA and telemetry solutions for upstream and downstream operations",
        icon: "🛢️"
    },
    {
        title: "Steels & Metals",
        description: "Real-time monitoring and control for metal processing facilities",
        icon: "🏭"
    },
    {
        title: "Material Handling",
        description: "Automated conveyor and logistics control systems",
        icon: "📦"
    },
    {
        title: "Infrastructure",
        description: "Smart infrastructure monitoring and managment solutions",
        icon: "🏗️"
    },
    {
        title: "Water & Wastewater",
        description: "Advanced water treatment and distribution monitoring",
        icon: "💧"
    },
    {
        title: "Industrial Automation",
        description: "End-to-end industrial automation and IoT solutions",
        icon: "🤖"
    },
    {
        title: "Power Utilities",
        description: "Smart grid and power distribution management systems",
        icon: "⚡"
    },
]

type Props = object

const ServicesSection = (_props: Props) => {
    return (
        <section className="px-4 py-16 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                        Industries We Serve
                    </h2>
                    <p className="mt-4 text-base text-slate-600 md:text-lg max-w-2xl mx-auto">
                        Specialized solutions for mission-critical sectors
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-xl border border-gray-200 hover:border-blue-300 card-hover group"
                        >
                            <div className="mb-4 text-4xl">{service.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-sm text-slate-600 mb-4">
                                {service.description}
                            </p>

                            <div className="flex items-center text-blue-600 font-medium text-sm">Learn More<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ServicesSection
