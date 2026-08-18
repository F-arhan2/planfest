import { UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/events", "Events"],
  ["#", "Host"],
  ["/about", "About us"],
  ["/pricing", "Pricing"],
] as const;

export default function Header() {
  const location = useLocation();
  return (
    <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <Link to="/" className="bg-gradient-to-br from-white to-[#8b949e] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
        Planfest
      </Link>
      <nav>
        <ul className="flex flex-wrap items-center justify-center gap-5 lg:gap-7">
          {links.map(([href, label]) => (
            <li key={label}>
              {href === "#" ? (
                <button onClick={() => alert("Host workspace coming next.")} className="text-sm font-medium text-[#8b949e] transition hover:text-white">
                  {label}
                </button>
              ) : (
                <Link
                  to={href}
                  className={`border-b-2 pb-1 text-sm font-medium transition ${
                    location.pathname === href ? "border-[#ff3c00] text-white" : "border-transparent text-[#8b949e] hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center justify-center gap-3">
        <Link to="/login" className="rounded-lg bg-gradient-to-r from-[#ff3c00] to-[#ff9100] px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(255,60,0,.2)] transition hover:-translate-y-0.5">
          Login / Sign up
        </Link>
        <button onClick={() => console.log("User profile menu clicked.")} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[.03]">
          <UserRound size={18} className="text-[#8b949e]" />
        </button>
      </div>
    </header>
  );
}