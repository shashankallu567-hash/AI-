import React from 'react';

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-72px)] bg-gradient-to-br from-[#E3F2FD] to-[#E0F7FA] p-6 dark:from-[#0B192C] dark:to-[#1A3636]">
            <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">

                <div className="inline-block p-1 bg-gradient-to-r from-primary to-secondary rounded-full">
                    <div className="px-4 py-1.5 bg-background rounded-full text-sm font-semibold flex items-center gap-2">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
                        </span>
                        AI Triage Agents Active
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    From symptoms to care — <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">instantly.</span>
                </h1>

                <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                    Built on WHO & CDC guidelines. Stop panic-searching symptoms. Get an instant risk score, recommended specialist, and directly book an appointment.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                    <a href="/triage" className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all">
                        Start Triage Wizard
                    </a>
                    <a href="/admin" className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white rounded-full font-bold text-lg shadow-sm border hover:bg-slate-50 transition-all">
                        View Analytics Dashboard
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16">
                    <FeatureCard
                        title="Evidence-Based"
                        desc="Predictive model strictly following WHO/CDC clinical guidelines."
                        icon="📊"
                    />
                    <FeatureCard
                        title="Real-Time Risk Meter"
                        desc="Visual 0-100 gauge indicating exactly where you stand."
                        icon="Gauge"
                    />
                    <FeatureCard
                        title="Instant Booking"
                        desc="Automatically locates the nearest specialist and secures your slot."
                        icon="🗓️"
                    />
                </div>
            </div>
        </div>
    );
}

function FeatureCard({ title, desc, icon }: { title: string, desc: string, icon: string }) {
    return (
        <div className="p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border shadow-sm flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
            <div className="text-4xl mb-4">{icon === 'Gauge' ? '⏱️' : icon}</div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
        </div>
    );
}
