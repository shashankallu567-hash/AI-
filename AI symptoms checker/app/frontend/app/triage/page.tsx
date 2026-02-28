"use client";

import { useState } from 'react';
import React from 'react';

// A visual gauge for Risk Score
function RealTimeRiskMeter({ score }: { score: number }) {
    const rotation = Math.min((score / 100) * 180, 180);
    const color = score < 25 ? 'bg-green-500' : score < 60 ? 'bg-yellow-500' : score < 80 ? 'bg-orange-500' : 'bg-red-600';

    return (
        <div className="flex flex-col items-center p-8 bg-white dark:bg-slate-900 rounded-3xl shadow-xl w-full max-w-sm mx-auto relative overflow-hidden">
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-6 drop-shadow-sm">Risk Meter</h3>

            {/* Semi-circle Gauge */}
            <div className="relative w-48 h-24 overflow-hidden">
                <div className="absolute top-0 left-0 w-48 h-48 border-8 border-slate-200 dark:border-slate-800 rounded-full"></div>
                <div
                    className="absolute top-0 left-0 w-48 h-48 border-8 border-transparent rounded-full origin-center transition-transform duration-1000 ease-in-out"
                    style={{ transform: `rotate(${rotation - 90}deg)`, borderTopColor: score < 25 ? '#22c55e' : score < 60 ? '#eab308' : score < 80 ? '#f97316' : '#dc2626', borderRightColor: score < 25 ? '#22c55e' : score < 60 ? '#eab308' : score < 80 ? '#f97316' : '#dc2626' }}
                ></div>

                {/* Needle */}
                <div
                    className="absolute bottom-0 left-1/2 w-1 h-20 bg-slate-800 dark:bg-white origin-bottom transition-transform duration-1000 ease-in-out shadow-md"
                    style={{ transform: `rotate(${rotation - 90}deg) translateX(-50%)` }}
                ></div>
                <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-slate-800 dark:bg-white rounded-full translate-x-1/2 translate-y-1/2 z-10"></div>
            </div>

            <div className="mt-8 text-center">
                <span className={`text-5xl font-extrabold ${score >= 80 ? 'text-red-500 animate-pulse' : 'text-slate-800 dark:text-white'}`}>
                    {score}
                </span>
                <span className="text-slate-500 block mt-2 font-medium">/ 100 WHO Score</span>
            </div>

            {score >= 80 && (
                <div className="absolute inset-0 bg-red-600/10 animate-pulse rounded-3xl pointer-events-none border-2 border-red-500" />
            )}
        </div>
    );
}

// Visualizer for mapping symptoms to organs
function OrganImpactVisualizer({ impact }: { impact: { heart: number, lungs: number, brain: number } }) {
    return (
        <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl shadow-sm text-center">
            <h3 className="font-bold text-lg mb-4 text-slate-700 dark:text-slate-200 mb-4">Affected Systems Engine</h3>
            <div className="flex justify-around items-end h-32 gap-4">
                <OrganBar name="Heart" value={impact.heart} color="bg-rose-500" />
                <OrganBar name="Lungs" value={impact.lungs} color="bg-blue-400" />
                <OrganBar name="Brain" value={impact.brain} color="bg-indigo-500" />
            </div>
        </div>
    );
}

function OrganBar({ name, value, color }: { name: string, value: number, color: string }) {
    return (
        <div className="flex flex-col items-center justify-end w-1/3">
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-t-lg relative flex items-end overflow-hidden" style={{ height: '100px' }}>
                <div className={`w-full ${color} transition-all duration-1000 rounded-t-lg`} style={{ height: `${value}%` }}></div>
            </div>
            <span className="mt-2 font-semibold text-sm">{name}</span>
            <span className="text-xs text-slate-500">{value}%</span>
        </div>
    );
}

export default function TriageWizard() {
    const [step, setStep] = useState(1);
    const [symptom, setSymptom] = useState('');
    const [age, setAge] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const simulateAgenticWorkflow = async () => {
        setLoading(true);
        // Simulating the agent workflow via a mock delay since backend isn't running locally for the user right now
        await new Promise(r => setTimeout(r, 2000));

        // Fake agent payload return based on input
        const isEmergency = symptom.toLowerCase().includes('chest pain');
        setResult({
            score: isEmergency ? 85 : 35,
            impact: {
                heart: isEmergency ? 90 : 10,
                lungs: isEmergency ? 40 : 10,
                brain: 5
            },
            specialization: isEmergency ? "Cardiology" : "General Physician",
            action: isEmergency ? "ER Alert" : "Book Specialist",
            clinics: isEmergency ? [] : [{ name: "City Health Care", distance: "2.1 mi" }]
        });
        setLoading(false);
        setStep(3);
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8">
            {step === 1 && (
                <div className="max-w-xl mx-auto space-y-6 pt-10">
                    <h2 className="text-3xl font-bold text-center mb-8">Tell us what you're feeling</h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Age</label>
                            <input
                                type="number"
                                className="w-full p-4 border rounded-xl text-lg shadow-sm focus:ring-2 focus:ring-primary focus:border-primary transition outline-none dark:bg-slate-800 dark:border-slate-700"
                                placeholder="Years"
                                value={age} onChange={e => setAge(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Primary Symptom</label>
                            <textarea
                                className="w-full p-4 border rounded-xl text-lg shadow-sm h-32 resize-none focus:ring-2 focus:ring-primary focus:border-primary transition outline-none dark:bg-slate-800 dark:border-slate-700"
                                placeholder="e.g. Mild chest pain, coughing for 3 days..."
                                value={symptom} onChange={e => setSymptom(e.target.value)}
                            />
                        </div>

                        <button
                            onClick={() => symptom ? setStep(2) : null}
                            className={`w-full py-4 rounded-xl font-bold text-lg shadow-md transition-all ${symptom ? 'bg-primary text-white hover:bg-primary/90' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                        >
                            Start Analysis Workflow
                        </button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="text-center pt-20 space-y-6">
                    <div className="w-16 h-16 border-4 border-slate-200 border-t-primary rounded-full animate-spin mx-auto mb-8"></div>
                    <h2 className="text-2xl font-bold animate-pulse text-slate-700">Agents are analyzing your symptoms...</h2>
                    <div className="space-y-2 text-slate-500 max-w-sm mx-auto bg-slate-100 p-4 rounded-lg text-left text-sm font-mono">
                        <p>✅ SymptomAnalysisAgent checking WHO DB...</p>
                        <p>✅ Extracting Red Flags...</p>
                        <p className="animate-pulse">⏳ RiskScoringAgent calculating severity...</p>
                    </div>
                    {setTimeout(simulateAgenticWorkflow, 3000) && null}
                </div>
            )}

            {step === 3 && result && (
                <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <RealTimeRiskMeter score={result.score} />
                        <OrganImpactVisualizer impact={result.impact} />
                    </div>

                    {result.score >= 80 ? (
                        <div className="p-8 bg-red-100 dark:bg-red-900/40 rounded-3xl border-2 border-red-500 text-center shadow-red-500/20 shadow-xl">
                            <h2 className="text-4xl pl-2 pr-2 pb-4 font-black text-red-600 dark:text-red-400 animate-pulse tracking-wide">🚨 ER ALERT</h2>
                            <p className="text-xl text-red-800 dark:text-red-200 font-medium max-w-lg mx-auto">
                                Your symptoms indicate a high-risk emergency. Please seek immediate medical attention or call emergency services right now! Do not drive yourself!
                            </p>
                        </div>
                    ) : (
                        <div className="p-8 bg-white dark:bg-slate-800 rounded-3xl shadow-lg border">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                👨‍⚕️ Matching Specialists ({result.specialization})
                            </h3>
                            <div className="space-y-4">
                                {result.clinics.map((c: any, i: number) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-xl border">
                                        <div>
                                            <h4 className="font-bold text-lg">{c.name}</h4>
                                            <p className="text-sm text-slate-500">{c.distance} away</p>
                                        </div>
                                        <button className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:shadow-lg transition">
                                            Book Now
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="text-center">
                        <button onClick={() => setStep(1)} className="text-primary font-semibold hover:underline">
                            Start new session
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
