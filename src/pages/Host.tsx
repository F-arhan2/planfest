import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    PlusCircle,
    Search,
    Sparkles,
    QrCode,
    Users,
    Trophy,
    ShieldCheck,
    BarChart3,
    ArrowRight
} from "lucide-react";
import Layout from "../components/Layout";

const hostFeatures = [
    {
        icon: QrCode,
        title: "Instant QR Check-ins",
        description: "Scan attendee badges in milliseconds. Eliminate venue lines completely.",
    },
    {
        icon: Users,
        title: "Team & Roster Control",
        description: "Manage registrations, handle team mergers, and review participant profiles.",
    },
    {
        icon: Trophy,
        title: "Structured Judging",
        description: "Equip judges with streamlined rubrics, automated scoring, and live leaderboards.",
    },
    {
        icon: BarChart3,
        title: "Real-Time Analytics",
        description: "Track check-in percentages, submission counts, and event activity live.",
    },
];

export default function Host() {
    const [showCreateModal, setShowCreateModal] = useState(false);

    return (
        <Layout>
            <div className="space-y-12">
                {/* HERO SECTION */}
                <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0e12] px-6 py-20 text-center shadow-2xl lg:px-10">

                    {/* Lava Glow Background Effect */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-50 blur-[90px]">
                        <div className="absolute top-[-10%] left-[20%] h-[380px] w-[380px] animate-[lava-flow-1_14s_ease-in-out_infinite_alternate] rounded-full bg-[radial-gradient(circle,rgba(255,60,0,0.85)_0%,rgba(255,106,0,0)_70%)] mix-blend-screen" />
                        <div className="absolute bottom-[-10%] right-[20%] h-[400px] w-[400px] animate-[lava-flow-2_18s_ease-in-out_infinite_alternate] rounded-full bg-[radial-gradient(circle,rgba(220,30,0,0.75)_0%,rgba(140,0,255,0)_70%)] mix-blend-screen" />
                    </div>

                    {/* Badge */}
                    <div className="relative z-10 mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#ff3c00]/30 bg-[#ff3c00]/10 px-4 py-1.5 text-xs font-semibold text-[#ff9100]">
                        <Sparkles size={14} />
                        <span>Organizer Workspace</span>
                    </div>

                    {/* Main Title & Subtitle */}
                    <h1 className="relative z-10 mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                        Host Your Next Great Event
                    </h1>
                    <p className="relative z-10 mx-auto mt-5 max-w-2xl text-base leading-7 text-[#8b949e]">
                        Create, manage, and grow your event with Planfest.
                    </p>

                    {/* CTA Buttons */}
                    <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/Createevent"
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff3c00] to-[#ff9100] px-7 py-3.5 font-bold text-white shadow-lg shadow-[#ff3c00]/20 transition hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(255,60,0,0.45)] active:scale-[0.98]"
                        >
                            <PlusCircle size={18} />
                            Create Your Event
                        </Link>

                        <Link
                            to="/events"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[.03] px-7 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/[.08]"
                        >
                            <Search size={18} />
                            Join an Existing Event
                        </Link>
                    </div>

                    <p className="relative z-10 mt-6 text-xs text-[#8b949e]">
                        Trusted by hackathons, summits, and builder communities worldwide.
                    </p>
                </section>

                {/* ORGANIZER TOOLS & FEATURES */}
                <section className="rounded-3xl border border-white/10 bg-[#111215] p-6 sm:p-10 lg:p-14">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">
                            POWERFUL INFRASTRUCTURE
                        </span>
                        <h2 className="mt-3 text-3xl font-extrabold">
                            Everything required to run smooth events.
                        </h2>
                        <p className="mt-3 text-[#8b949e]">
                            Stop stitching together forms, spreadsheets, and messaging groups. Planfest powers the entire event lifecycle under one roof.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {hostFeatures.map((feat) => {
                            const Icon = feat.icon;
                            return (
                                <div
                                    key={feat.title}
                                    className="rounded-2xl border border-white/10 bg-[#0d0e12] p-6 transition hover:border-white/20"
                                >
                                    <div className="inline-flex rounded-xl border border-[#ff3c00]/20 bg-[#ff3c00]/10 p-3 text-[#ff9100]">
                                        <Icon size={22} />
                                    </div>
                                    <h3 className="mt-4 text-lg font-bold">{feat.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#8b949e]">
                                        {feat.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* CREATION QUICK STEPS */}
                <section className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-[#111215] p-8 sm:p-10">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">
                            QUICK LAUNCH
                        </span>
                        <h2 className="mt-3 text-2xl font-extrabold">Ready in under 5 minutes</h2>
                        <ul className="mt-6 space-y-4">
                            {[
                                "Set event details, schedule, and tracks.",
                                "Customize participant registration forms.",
                                "Share registration link with your community.",
                                "Monitor live entries and manage check-ins on event day.",
                            ].map((step, idx) => (
                                <li key={step} className="flex items-start gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff3c00]/20 text-xs font-bold text-[#ff9100]">
                                        {idx + 1}
                                    </span>
                                    <span className="text-sm text-[#c7cbd1]">{step}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col justify-between rounded-3xl border border-[#ff3c00]/20 bg-gradient-to-br from-[#1a0b06] to-[#0d0e12] p-8 sm:p-10">
                        <div>
                            <ShieldCheck className="text-[#ff9100]" size={32} />
                            <h2 className="mt-4 text-2xl font-extrabold">Host Support Guarantee</h2>
                            <p className="mt-3 text-sm leading-relaxed text-[#8b949e]">
                                Need custom criteria, specialized meal management, or white-labeling for enterprise events? Our team is available 24/7 during your event day.
                            </p>
                        </div>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="mt-8 inline-flex items-center gap-2 self-start font-bold text-[#ff9100] hover:text-white"
                        >
                            Start Hosting Now <ArrowRight size={16} />
                        </button>
                    </div>
                </section>
            </div>
        </Layout>
    );
}