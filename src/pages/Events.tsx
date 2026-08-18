import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { events } from "../data/events";

const categories = ["All Events", "Hackathons", "Competitions", "Workshops"];

export default function Events() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Events");
  const filtered = useMemo(() => events.filter(e => {
    const q = query.toLowerCase();
    const matchText = !q || `${e.title} ${e.subtitle} ${e.description} ${e.tags.join(" ")}`.toLowerCase().includes(q);
    const matchCategory = category === "All Events" || (category === "Hackathons" && e.type === "Hackathon") || (category === "Competitions" && e.type === "Competition");
    return matchText && matchCategory;
  }), [query, category]);

  return <Layout>

    <section className="mt-8 rounded-3xl border border-white/10 bg-[#0d0e12] p-5 sm:p-8">
      <div className="flex rounded-xl border border-white/10 bg-[#14161f] p-1.5">
        <Search className="m-2.5 shrink-0 text-[#8b949e]" size={18} />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search events, technologies, or topics..." className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-[#66707a]" />
        <button onClick={() => setQuery(query.trim())} className="rounded-lg bg-gradient-to-r from-[#ff3c00] to-[#ff9100] px-5 py-2 text-sm font-bold">Search</button>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <SlidersHorizontal size={16} className="mr-1 text-[#8b949e]" />
        {categories.map(c => <button key={c} onClick={() => setCategory(c)} className={`rounded-full border px-4 py-2 text-sm transition ${category === c ? "border-[#ff3c00] bg-[#ff3c00]/10 text-white" : "border-white/10 bg-white/[.03] text-[#8b949e] hover:text-white"}`}>{c}</button>)}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <select className="rounded-xl border border-white/10 bg-[#14161f] px-4 py-3 text-sm text-[#8b949e] outline-none"><option>Any Location</option><option>India</option><option>Online</option></select>
        <select className="rounded-xl border border-white/10 bg-[#14161f] px-4 py-3 text-sm text-[#8b949e] outline-none"><option>Any Technology</option><option>AI/ML</option><option>Cloud</option><option>Web3</option></select>
        <select className="rounded-xl border border-white/10 bg-[#14161f] px-4 py-3 text-sm text-[#8b949e] outline-none"><option>Any Date</option><option>This Month</option><option>Next Month</option></select>
      </div>
    </section>

    <section className="mt-8">
      <div className="mb-5 flex items-end justify-between"><div><span className="text-xs font-bold uppercase tracking-wider text-[#ff9100]">DISCOVER</span><h2 className="mt-2 text-2xl font-extrabold">Upcoming Events</h2></div><span className="text-sm text-[#8b949e]">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span></div>
      {filtered.length ? <div className="grid gap-5 lg:grid-cols-3">{filtered.map(e => <article key={e.id} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111215] transition hover:-translate-y-1 hover:border-[#ff3c00]/30">
        <div className="h-32 bg-gradient-to-br from-[#24100a] via-[#111215] to-[#1b1d25] p-5"><span className="rounded-full bg-[#ff3c00]/10 px-3 py-1 text-xs font-bold text-[#ff9100]">{e.type}</span></div>
        <div className="p-6"><h3 className="text-xl font-extrabold">{e.title}</h3><h4 className="mt-1 font-semibold text-[#c7cbd1]">{e.subtitle}</h4><p className="mt-3 text-sm leading-6 text-[#8b949e]">{e.description}</p><div className="mt-5 flex flex-wrap gap-2">{e.tags.map(t => <span key={t} className="rounded-md border border-white/10 bg-white/[.03] px-2 py-1 text-xs text-[#8b949e]">{t}</span>)}</div><Link to={`/events/${e.id}`} onClick={ev => ev.preventDefault()} className="mt-6 inline-block text-sm font-bold text-[#ff9100]">View Event →</Link></div>
      </article>)}</div> : <div className="rounded-2xl border border-white/10 bg-[#111215] py-16 text-center"><h3 className="text-xl font-bold">No events found</h3><p className="mt-2 text-[#8b949e]">Try changing your search terms or clearing your applied filters.</p><button onClick={() => { setQuery(""); setCategory("All Events") }} className="mt-5 rounded-lg border border-white/15 px-5 py-2 text-sm font-bold">Clear Filters</button></div>}
    </section>
  </Layout>;
}