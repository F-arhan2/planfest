import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/[.08] bg-[#050505] px-6 py-12 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:pr-12">
          <Link to="/" className="bg-gradient-to-br from-white to-[#8b949e] bg-clip-text text-2xl font-extrabold text-transparent">Planfest</Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#8b949e]">The all-in-one infrastructure platform for organizing, managing, and scaling high-impact hackathons worldwide.</p>
        </div>
        <FooterColumn title="Platform" links={[["/events","Explore Events"],["#","Host Hackathon"],["/pricing","Pricing Plans"]]} />
        <FooterColumn title="Resources" links={[["/about","About Us"],["#","Documentation"]]} />
        <FooterColumn title="Legal" links={[["#","Privacy Policy"],["#","Terms of Service"]]} />
      </div>
      <div className="mx-auto mt-10 max-w-[1440px] border-t border-white/[.06] pt-6 text-center text-xs text-[#8b949e] md:text-left">
        © 2026 Planfest Inc. All rights reserved.
      </div>
    </footer>
  );
}
function FooterColumn({ title, links }: { title: string; links: readonly (readonly [string,string])[] }) {
  return <div><h4 className="mb-4 text-sm font-bold text-white">{title}</h4><ul className="space-y-3">{links.map(([href,label]) => <li key={label}><Link to={href} className="text-sm text-[#8b949e] hover:text-white">{label}</Link></li>)}</ul></div>;
}