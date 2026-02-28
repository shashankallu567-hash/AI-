"use client";

import React, { useEffect, useState } from 'react';
import {
    Users,
    Activity,
    AlertTriangle,
    Clock,
    ChevronRight,
    Search,
    RefreshCw,
    TrendingUp,
    ShieldAlert
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAnalytics = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5001/symptom/analytics');
            if (!response.ok) throw new Error('Failed to fetch analytics');
            const data = await response.ok ? await response.json() : null;
            setStats(data);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Could not connect to the backend analytics engine.');
            // Fallback to mock data for demonstration if backend is down
            setStats({
                totalSessions: 124,
                stats: { avgRisk: 42.5, highRiskCount: 18 },
                recentSessions: [
                    { _id: '1', primarySymptom: 'Chest Pain', riskScore: 85, createdAt: new Date().toISOString() },
                    { _id: '2', primarySymptom: 'Mild Cough', riskScore: 25, createdAt: new Date().toISOString() },
                    { _id: '3', primarySymptom: 'Persistent Headache', riskScore: 55, createdAt: new Date().toISOString() },
                ]
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Analytics Dashboard
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Real-time monitoring of AI Triage sessions.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={fetchAnalytics}
                            className="p-2 bg-white dark:bg-slate-800 border rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95"
                        >
                            <RefreshCw className={`w-5 h-5 text-slate-600 dark:text-slate-300 ${loading ? 'animate-spin' : ''}`} />
                        </button>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search sessions..."
                                className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border rounded-xl shadow-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all w-64"
                            />
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 rounded-2xl flex items-center gap-3 text-amber-800 dark:text-amber-200">
                        <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                        <p className="text-sm font-medium">{error} Showing simulated data.</p>
                    </div>
                )}

                {/* Stats Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    <StatCard
                        title="Total Sessions"
                        value={stats?.totalSessions || 0}
                        icon={<Users className="w-6 h-6" />}
                        color="bg-blue-500"
                        trend="+12% today"
                        variants={itemVariants}
                    />
                    <StatCard
                        title="Avg Risk Score"
                        value={`${stats?.stats?.avgRisk?.toFixed(1) || 0}%`}
                        icon={<TrendingUp className="w-6 h-6" />}
                        color="bg-indigo-500"
                        trend="Stable"
                        variants={itemVariants}
                    />
                    <StatCard
                        title="High Risk (70+)"
                        value={stats?.stats?.highRiskCount || 0}
                        icon={<AlertTriangle className="w-6 h-6" />}
                        color="bg-rose-500"
                        trend="+3 since last hour"
                        variants={itemVariants}
                    />
                    <StatCard
                        title="Agent Uptime"
                        value="99.9%"
                        icon={<Activity className="w-6 h-6" />}
                        color="bg-emerald-500"
                        trend="Healthy"
                        variants={itemVariants}
                    />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Recent Sessions Table */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 bg-white dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden"
                    >
                        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                            <h2 className="text-xl font-bold">Recent Triage Activities</h2>
                            <button className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
                                View All <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold">
                                    <tr>
                                        <th className="px-6 py-4">Symptom</th>
                                        <th className="px-6 py-4">Risk Score</th>
                                        <th className="px-6 py-4">Timestamp</th>
                                        <th className="px-6 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                    {stats?.recentSessions?.map((session: any) => (
                                        <tr key={session._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">
                                                {session.primarySymptom}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-2 h-2 rounded-full ${session.riskScore >= 70 ? 'bg-red-500' : 'bg-green-500'}`} />
                                                    <span className="font-bold">{session.riskScore}%</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-slate-500 text-sm">
                                                {new Date(session.createdAt).toLocaleTimeString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${session.riskScore >= 70
                                                        ? 'bg-red-100 text-red-600'
                                                        : 'bg-emerald-100 text-emerald-600'
                                                    }`}>
                                                    {session.riskScore >= 70 ? 'Emergency' : 'Standard'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {(!stats?.recentSessions || stats.recentSessions.length === 0) && (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic">
                                                No sessions found yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>

                    {/* Alerts & Notifications */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden"
                        >
                            <div className="relative z-10">
                                <ShieldAlert className="w-10 h-10 text-rose-500 mb-4" />
                                <h3 className="text-xl font-bold mb-2">Emergency Hub</h3>
                                <p className="text-slate-400 text-sm mb-6">
                                    Real-time priority alerts for critical symptom matches.
                                </p>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                        <div className="text-sm">
                                            <p className="font-semibold text-white">Chest Pain Alert</p>
                                            <p className="text-slate-400 text-xs">2 mins ago • ER Notified</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 opacity-50">
                                        <div className="w-2 h-2 rounded-full bg-slate-500" />
                                        <div className="text-sm">
                                            <p className="font-semibold text-white">High Fever (104F)</p>
                                            <p className="text-slate-400 text-xs">15 mins ago • Resolved</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm"
                        >
                            <h3 className="font-bold flex items-center gap-2 mb-4">
                                <Clock className="w-5 h-5 text-primary" />
                                System Health
                            </h3>
                            <div className="space-y-4">
                                <HealthBar label="API Response" value={98} color="bg-emerald-500" />
                                <HealthBar label="Database Load" value={14} color="bg-blue-500" />
                                <HealthBar label="AI Token Usage" value={45} color="bg-indigo-500" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, color, trend, variants }: any) {
    return (
        <motion.div
            variants={variants}
            className="p-6 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group"
        >
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${color} rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    {icon}
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</span>
            </div>
            <div>
                <h3 className="text-3xl font-black text-slate-800 dark:text-white">{value}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">{trend}</p>
            </div>
        </motion.div>
    );
}

function HealthBar({ label, value, color }: any) {
    return (
        <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold mb-1">
                <span>{label}</span>
                <span>{value}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${color}`}
                />
            </div>
        </div>
    );
}
