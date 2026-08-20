import type { ReactNode } from "react";
import { ArrowRight, Check, Users, Trophy, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const lifecycle = [
  ["01", "Discover", "Find an event that matches your interests."],
  ["02", "Register", "Create your profile and register in seconds."],
  ["03", "Build", "Form your team, attend sessions, and build your project."],
  ["04", "Submit", "Submit your project before the deadline."],
  ["05", "Judge", "Judges evaluate projects using structured criteria."],
  ["06", "Win", "Results are calculated and winners are announced."],
];

const organizer = ["Participant Management", "Team Management", "QR Check-in", "Schedule Management", "Announcements", "Food & Swag", "Project Submissions", "Judge Management", "Live Leaderboards", "Analytics"];
const participant = ["Discover hackathons", "Register", "Find teammates", "Access your event pass", "Follow the schedule", "Receive announcements", "Submit projects", "Track results"];

export default function Home() {
  return (
    <Layout>
      {/* HERO SECTION WITH ANIMATED LAVA BACKGROUND */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0e12] px-6 py-20 text-center shadow-2xl lg:px-10">

        {/* --- ANIMATED LAVA BACKGROUND --- */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-60 blur-[80px]">
          {/* Lava Blob 1 - Orange */}
          <div className="absolute top-[10%] left-[15%] h-[350px] w-[350px] animate-[lava-flow-1_14s_ease-in-out_infinite_alternate] rounded-full bg-[radial-gradient(circle,rgba(255,60,0,0.85)_0%,rgba(255,106,0,0)_70%)] mix-blend-screen" />

          {/* Lava Blob 2 - Deep Red/Purple */}
          <div className="absolute bottom-[-10%] right-[10%] h-[420px] w-[420px] animate-[lava-flow-2_18s_ease-in-out_infinite_alternate] rounded-full bg-[radial-gradient(circle,rgba(220,30,0,0.75)_0%,rgba(140,0,255,0)_70%)] mix-blend-screen" />

          {/* Lava Blob 3 - Gold */}
          <div className="absolute top-[25%] left-[40%] h-[300px] w-[300px] animate-[lava-flow-3_12s_ease-in-out_infinite_alternate] rounded-full bg-[radial-gradient(circle,rgba(255,150,0,0.75)_0%,rgba(255,60,0,0)_70%)] mix-blend-screen" />
        </div>

        {/* --- HERO CONTENT --- */}
        <h1 className="relative z-10 mx-auto mt-5 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Plan, Run, and Scale Hackathons Without the Chaos.
        </h1>
        <p className="relative z-10 mx-auto mt-5 max-w-2xl text-base leading-7 text-[#8b949e]">
          Planfest brings registration, teams, check-ins, communication, submissions, judging, and live results into one powerful platform.
        </p>
        <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/events" className="rounded-xl bg-gradient-to-r from-[#ff3c00] to-[#ff9100] px-6 py-3 font-bold shadow-lg shadow-[#ff3c00]/20 transition hover:shadow-[0_0_25px_rgba(255,60,0,0.45)]">
            Explore Hackathons
          </Link>
          <Link
            to="/host"
            className="rounded-xl border border-white/15 bg-white/[.03] px-6 py-3 font-bold hover:bg-white/[.06]"
          >
            Host a Hackathon
          </Link>
        </div>
        <p className="relative z-10 mt-6 text-xs text-[#8b949e]">Built for organizers, judges, mentors, and participants.</p>
      </section>

      <FeatureSection tag="SECTION 1 — EVENT DAY INFRASTRUCTURE" title={<>Zero Paper. Zero Queues. <span className="text-[#ff5a1f]">Just Check In.</span></>} text="Forget registration desks, spreadsheets, and paper attendance sheets. Planfest turns event-day operations into a simple digital workflow." reverse={false}>
        <div className="relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] p-5 shadow-2xl">
          <div className="scan-line absolute left-0 right-0 top-1/2 h-px bg-[#ff3c00] shadow-[0_0_25px_#ff3c00]" />
          <div className="flex h-full flex-col justify-center gap-3">
            {["Attendance Verified", "Participant Check-in", "Meal Token Redeemed"].map((x, i) => (
              <div key={x} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.03] p-4">
                <Check size={18} className="text-green-400" />
                <span>{x}</span>
                <span className="ml-auto text-xs text-[#8b949e]">{i === 2 ? "Lunch Pass #042" : "Verified"}</span>
              </div>
            ))}
          </div>
        </div>
      </FeatureSection>

      <FeatureSection tag="SECTION 2 — COMMUNITY" title="Your Entire Hackathon, In One Place." text="Participants shouldn't have to jump between WhatsApp, Discord, Google Forms, email, and spreadsheets. Planfest keeps your community connected throughout the event." reverse>
        <Mockup title="Community Hub & Team Formation Interface">
          <div className="grid grid-cols-2 gap-3">
            {["Team Alpha", "Team Nova", "AI Builders", "Cloud Crew"].map((x) => (
              <div key={x} className="rounded-xl border border-white/10 bg-white/[.03] p-4 text-sm">
                <Users size={17} className="mb-3 text-[#ff9100]" />
                {x}
                <p className="mt-1 text-xs text-[#8b949e]">4 members</p>
              </div>
            ))}
          </div>
        </Mockup>
      </FeatureSection>

      <FeatureSection tag="SECTION 3 — JUDGING" title={<>Judge Projects.<br /><span className="text-[#ff5a1f]">Not Spreadsheets.</span></>} text="Give judges a dedicated evaluation workspace designed for fast and consistent scoring." reverse={false}>
        <Mockup title="Judging Workspace">
          <div className="space-y-3">
            {["Innovation", "Technical Implementation", "Design", "Impact"].map((x) => (
              <div key={x}>
                <div className="mb-1 flex justify-between text-xs">
                  <span>{x}</span>
                  <span className="text-[#8b949e]">8/10</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-[#ff3c00] to-[#ff9100]" />
                </div>
              </div>
            ))}
          </div>
        </Mockup>
      </FeatureSection>

      <FeatureSection tag="SECTION 4 — CONTROL CENTER" title={<>One Dashboard.<br /><span className="text-[#ff5a1f]">Complete Control.</span></>} text="Give organizers a live overview of their entire event. Monitor registrations, attendance, teams, submissions, judging progress, announcements, and event activity from one centralized control center." reverse>
        <Mockup title="Control Center">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[["Registrations", "842"], ["Teams", "156"], ["Submissions", "91"], ["Judged", "68%"]].map(([a, b]) => (
              <div key={a} className="rounded-xl border border-white/10 bg-white/[.03] p-4">
                <BarChart3 size={16} className="text-[#ff9100]" />
                <p className="mt-3 text-xs text-[#8b949e]">{a}</p>
                <p className="mt-1 text-xl font-bold">{b}</p>
              </div>
            ))}
          </div>
        </Mockup>
      </FeatureSection>

      <section className="mb-8 rounded-3xl border border-white/10 bg-[#111215] p-6 sm:p-10 lg:p-14">
        <span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">SECTION 5 — COMPLETE HACKATHON LIFECYCLE</span>
        <h2 className="mt-3 text-3xl font-extrabold">From Registration to Results.</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-6">
          {lifecycle.map(([num, title, text]) => (
            <div key={num} className="rounded-xl border border-white/10 bg-[#0d0e12] p-5">
              <span className="text-xs font-bold text-[#ff3c00]">{num}</span>
              <h4 className="mt-3 font-bold">{title}</h4>
              <p className="mt-2 text-sm leading-6 text-[#8b949e]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Audience tag="SECTION 6 — FOR ORGANIZERS" title="Built for the People Behind the Hackathon." text="Running a hackathon means managing hundreds of moving pieces. Planfest brings them together." pills={organizer} link="/login" label="Become a Host →" />
        <Audience tag="SECTION 7 — FOR PARTICIPANTS" title="Everything You Need Before, During, and After." text="A seamless, unified builder experience designed so you can focus strictly on building." pills={participant} link="/events" label="Explore Hackathons →" />
      </section>

      <section className="my-8 rounded-3xl border border-[#ff3c00]/20 bg-gradient-to-br from-[#1a0b06] to-[#0d0e12] px-6 py-14 text-center">
        <Trophy className="mx-auto text-[#ff9100]" />
        <h2 className="mt-4 text-3xl font-extrabold">Your next hackathon deserves better infrastructure.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[#8b949e]">Planfest gives you everything you need to plan, manage, and run it — without the operational chaos.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/login" className="rounded-xl bg-gradient-to-r from-[#ff3c00] to-[#ff9100] px-6 py-3 font-bold">Host Your Hackathon</Link>
          <Link to="/events" className="rounded-xl border border-white/15 px-6 py-3 font-bold">Explore Events</Link>
        </div>
      </section>
    </Layout>
  );
}

function FeatureSection({ tag, title, text, children, reverse }: { tag: string; title: React.ReactNode; text: string; children: ReactNode; reverse: boolean }) {
  return (
    <section className={`mb-8 flex flex-col gap-8 rounded-3xl border border-white/10 bg-[#111215] p-6 sm:p-10 lg:flex-row lg:items-center lg:p-14 ${reverse ? "lg:flex-row-reverse" : ""}`}>
      <div className="flex-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">{tag}</span>
        <h2 className="mt-4 text-3xl font-extrabold leading-tight">{title}</h2>
        <p className="mt-4 max-w-xl leading-7 text-[#8b949e]">{text}</p>
      </div>
      <div className="w-full max-w-xl flex-1">{children}</div>
    </section>
  );
}

function Mockup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d0e12] p-5 shadow-2xl">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm font-bold">{title}</span>
        <span className="h-2 w-2 rounded-full bg-[#ff3c00] shadow-[0_0_12px_#ff3c00]" />
      </div>
      {children}
    </div>
  );
}

function Audience({ tag, title, text, pills, link, label }: { tag: string; title: string; text: string; pills: string[]; link: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111215] p-7 sm:p-10">
      <span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">{tag}</span>
      <h2 className="mt-4 text-2xl font-extrabold">{title}</h2>
      <p className="mt-3 text-[#8b949e]">{text}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {pills.map((x) => (
          <span key={x} className="rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-xs text-[#c7cbd1]">{x}</span>
        ))}
      </div>
      <Link to={link} className="mt-7 inline-flex items-center gap-2 font-bold text-[#ff9100] hover:text-white">{label}<ArrowRight size={16} /></Link>
    </div>
  );
}