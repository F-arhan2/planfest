import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";

export default function Login() {
 const [mode,setMode]=useState<"login"|"signup">("login");
 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");

 const submit=(e:FormEvent)=>{e.preventDefault();alert(mode==="login"?`Signing in ${email}...`:`Creating account for ${name || email}...`);};

 return <main className="flex min-h-screen items-center justify-center bg-black px-5 py-8 text-white">
  <div className="w-full max-w-[420px]">
   <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[#8b949e] hover:text-white"><ArrowLeft size={18}/>Back to Home</Link>
   <div className="mb-6 text-center"><Link to="/" className="bg-gradient-to-br from-white to-[#8b949e] bg-clip-text text-3xl font-extrabold text-transparent">Planfest</Link><p className="mt-2 text-sm text-[#8b949e]">Access your event dashboard and organizer tools</p></div>
   <div className="rounded-3xl border border-white/10 bg-[#111215] p-6 shadow-2xl sm:p-8">
    <div className="grid grid-cols-2 rounded-xl border border-white/10 bg-[#0b0c10] p-1"><button onClick={()=>setMode("login")} className={`rounded-lg py-2 text-sm font-bold ${mode==="login"?"bg-white/[.08] text-white":"text-[#8b949e]"}`}>Login</button><button onClick={()=>setMode("signup")} className={`rounded-lg py-2 text-sm font-bold ${mode==="signup"?"bg-white/[.08] text-white":"text-[#8b949e]"}`}>Sign Up</button></div>
    <button onClick={()=>alert("Redirecting to Google OAuth verification...")} className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[.03] px-4 py-3 text-sm font-bold hover:bg-white/[.06]"><span className="grid h-5 w-5 place-items-center rounded-full bg-white text-xs font-black text-[#4285F4]">G</span>Continue with Google</button>
    <div className="my-6 flex items-center gap-3 text-xs text-[#66707a]"><span className="h-px flex-1 bg-white/10"/><span>OR</span><span className="h-px flex-1 bg-white/10"/></div>
    <form onSubmit={submit} className="space-y-5">
      {mode==="signup" && <Field label="Full Name" value={name} onChange={setName} placeholder="Name"/>}
      <Field label="Email Address" value={email} onChange={setEmail} placeholder="name@domain.com" type="email"/>
      <div><div className="mb-2 flex items-center justify-between"><label className="text-sm font-medium">Password</label>{mode==="login"&&<a href="#" className="text-xs text-[#ff9100]">Forgot?</a>}</div><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-sm outline-none transition focus:border-[#ff3c00]"/></div>
      <button className="w-full rounded-xl bg-gradient-to-r from-[#ff3c00] to-[#ff9100] px-4 py-3 font-bold">{mode==="login"?"Sign In":"Create Account"}</button>
    </form>
   </div>
   <p className="mt-5 text-center text-xs leading-5 text-[#66707a]">Protected by reCAPTCHA and subject to the Planfest <a href="#" className="text-[#8b949e]">Privacy Policy</a>.</p>
  </div>
 </main>;
}
function Field({label,value,onChange,placeholder,type="text"}:{label:string;value:string;onChange:(v:string)=>void;placeholder:string;type?:string}) {
 return <div><label className="mb-2 block text-sm font-medium">{label}</label><input required type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-sm outline-none transition focus:border-[#ff3c00]"/></div>;
}