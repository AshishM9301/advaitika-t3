import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type Props = object

const AboutSection = (_props: Props) => {
    return (
        <section className="bg-slate-50 px-4 py-16">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                    {/* Left Image */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                            About <span className="text-blue-600">Advaitika</span> Technologies
                        </h2>
                        <p className="text-base text-slate-600 md:text-lg">
                            Advaitika is a leading engineering solutions provider committed to delivering innovative and sustainable solutions across multiple industries. With our expertise spanning mining, oil & gas, power utilities, and infrastructure, we transform challenges into opportunities.
                        </p>
                        <p className="text-base text-slate-600 md:text-lg">
                            Our team of experienced professionals combines technical excellence with creative problem-solving to deliver projects that exceed expectations. We pride ourselves on building long-term relationships with our clients through consistent quality and reliable service.
                        </p>
                        <Link
                            href="/about"
                            className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                            Learn More
                            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    {/* Right Image */}
                    <div className="relative h-64 w-full lg:h-96 shadow-2xl">
                        <Image
                            src="https://images.unsplash.com/photo-1717386255773-1e3037c81788"
                            alt="About Advaitika"
                            fill
                            className="object-cover rounded-lg"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection