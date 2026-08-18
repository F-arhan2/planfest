import { Check, ArrowRight, Target } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const principles = [
  ["01","Simplicity","Complex events don't need complicated tools. Every workflow should be easy to understand and quick to use."],
  ["02","Reliability","When hundreds of people depend on a platform during an event, it needs to work when it matters."],
  ["03","Transparency","Registrations, attendance, submissions, judging, and results should be organized and easy to track."],
  ["04","Community","Hackathons are more than competitions. They're places where people meet, collaborate, learn, and build something together."],
  ["05","Innovation","The tools used to run hackathons should evolve as quickly as the communities using them."],
];

export default function About() {
 return <Layout>
  <section className="rounded-3xl border border-white/10 bg-[#0d0e12] px-6 py-16 text-center sm:px-12 lg:py-24">
    <span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">ABOUT PLANFEST</span>
    <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl">Hackathons are about building. Managing them shouldn't get in the way.</h1>
    <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#8b949e]">Planfest is an event infrastructure platform built to make hackathons easier to organize, easier to participate in, and smoother to run.</p>
  </section>

  <section className="my-8 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
    <div className="rounded-3xl border border-white/10 bg-[#111215] p-7 sm:p-10"><span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">WHY PLANFEST?</span><h2 className="mt-4 text-3xl font-extrabold">Because running a hackathon shouldn't mean running a spreadsheet.</h2><p className="mt-4 leading-7 text-[#8b949e]">Organizing a hackathon involves hundreds of moving parts. When workflows are spread across forms, spreadsheets, messaging apps, and disconnected tools, things get messy quickly. Planfest was built to bring everything together.</p><div className="mt-7 rounded-2xl border border-[#ff3c00]/20 bg-[#ff3c00]/5 p-5 font-bold">One platform. One source of truth. One smoother event.</div></div>
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1d0b06] to-[#111215] p-7 sm:p-10"><Target className="text-[#ff9100]"/><span className="mt-8 block text-xs font-bold uppercase tracking-wider text-[#ff9100]">OUR MISSION</span><h2 className="mt-3 text-3xl font-extrabold">Make great hackathons easier to run.</h2><p className="mt-4 leading-7 text-[#8b949e]">Give organizers the infrastructure they need to focus on creating great experiences instead of managing administrative chaos.</p><p className="mt-3 leading-7 text-[#8b949e]">Spend less time tracking spreadsheets and more time helping people build, collaborate, learn, and innovate.</p></div>
  </section>

  <section className="rounded-3xl border border-white/10 bg-[#111215] p-7 sm:p-10"><span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">CORE PRINCIPLES</span><h2 className="mt-3 text-3xl font-extrabold">What We Believe</h2><div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{principles.map(([num,title,text])=><div key={num} className="rounded-2xl border border-white/10 bg-[#0d0e12] p-5"><span className="text-sm font-bold text-[#ff3c00]">{num}</span><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#8b949e]">{text}</p></div>)}</div></section>

  <section className="my-8 grid gap-6 lg:grid-cols-2">
    <div className="rounded-3xl border border-white/10 bg-[#111215] p-7 sm:p-10"><span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">ECOSYSTEM</span><h2 className="mt-3 text-3xl font-extrabold">Built for Everyone Behind the Event</h2><div className="mt-6 space-y-4">{[["For Organizers","Create and manage the entire event from one centralized control center."],["For Participants","Discover events, find teammates, stay updated, submit projects, and track your journey."],["For Judges","Evaluate projects using structured criteria without spreadsheets or manual calculations."],["For Volunteers","Handle check-ins, attendance, food, swag, and event-day operations efficiently."]].map(([title,text])=><div key={title} className="flex gap-4"><Check className="mt-1 shrink-0 text-[#ff9100]" size={20}/><div><h4 className="font-bold">{title}</h4><p className="mt-1 text-sm leading-6 text-[#8b949e]">{text}</p></div></div>)}</div></div>
    <div className="rounded-3xl border border-white/10 bg-[#111215] p-7 sm:p-10"><span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">VISION</span><h2 className="mt-3 text-3xl font-extrabold">Where We're Going</h2><p className="mt-4 leading-7 text-[#8b949e]">We're building more than a hackathon platform. Today, Planfest is focused on hackathons. Tomorrow, the same infrastructure can power:</p><div className="mt-6 flex flex-wrap gap-2">{["College Fests","Competitions","Workshops","Conferences","Tech Events","Innovation Challenges"].map(x=><span key={x} className="rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-sm">{x}</span>)}</div><p className="mt-6 leading-7 text-[#8b949e]">Our long-term vision is to become the infrastructure layer that helps communities plan, coordinate, and run events at any scale.</p></div>
  </section>

  <section className="my-8 rounded-3xl border border-[#ff3c00]/20 bg-gradient-to-r from-[#180904] to-[#0d0e12] px-6 py-14 text-center"><h2 className="text-3xl font-extrabold">Build More. Manage Less.</h2><p className="mx-auto mt-4 max-w-2xl text-[#8b949e]">Great events should be remembered for the people, ideas, and projects they bring together — not the spreadsheets behind them. Planfest is here to make that possible.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/login" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff3c00] to-[#ff9100] px-6 py-3 font-bold">Create an Event <ArrowRight size={17}/></Link><Link to="/events" className="rounded-xl border border-white/15 px-6 py-3 font-bold">Explore Events →</Link></div></section>
 </Layout>;
}