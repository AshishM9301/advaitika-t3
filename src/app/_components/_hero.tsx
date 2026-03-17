import React from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRightIcon } from 'lucide-react'

type Props = object

const HeroSection = (_props: Props) => {
    return (
        <section
            className="relative flex min-h-[600px] items-center px-4 py-20"
            style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1652145595413-0a79398e5888?w=1920&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className="absolute inset-0 hero-overlay"></div>
            <div className="max-w-7xl mx-auto items-center gap-12  backdrop-blur-[0px] rounded-lg p-4">
                {/* Left Content */}
                <div className="space-y-6">
                    <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                        Powering Mission-Critical Industries
                    </h1>
                    <p className="text-lg  md:text-2xl text-slate-300  max-w-2xl mx-auto">
                        Delivering robust network solutions and cutting-edge wireless communication systems for government and industrial sectors
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Button
                            size="lg"
                            variant="default"
                            className="rounded-lg border-2 border-blue-600 bg-blue-600 px-8 py-8 text-lg font-medium text-white transition-colors hover:bg-blue-700"
                        >
                            Get Started <ArrowRightIcon className="w-18 h-18" />
                        </Button>
                        <Button
                            variant="default"
                            className="rounded-lg border-2 backdrop-blur-md bg-white/40 border-white px-8 py-8 text-lg font-medium text-white transition-colors hover:bg-slate-800"
                        >
                            View Solutions
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection