'use client';
import Link from 'next/link';
import { ShieldCheck, Users, ArrowLeft } from 'lucide-react';
export default function LoginPage(){
 return <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
  <div className="w-full max-w-lg">
   <div className="mb-8 flex items-center gap-3"><img src="/logos/logo-mark.webp" className="h-10 w-10" alt="Meeting Automator"/><div><h1 className="font-semibold text-lg">Meeting Automator</h1><p className="text-sm text-white/45">Workspace sign in</p></div></div>
   <div className="rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:p-9">
    <h2 className="text-2xl font-semibold">Welcome back</h2><p className="mt-2 mb-7 text-sm text-white/50">Choose your account type to continue.</p>
    <div className="grid gap-4">
     <Link href="/login/admin" className="group rounded-2xl border border-white/10 p-5 hover:border-blue-400/50 hover:bg-white/[.04]"><div className="flex items-center gap-3"><span className="rounded-xl bg-blue-500/15 p-3 text-blue-300"><ShieldCheck/></span><div><h3 className="font-semibold">Admin Login</h3><p className="text-sm text-white/45">Company administrator · Firebase</p></div><span className="ml-auto">→</span></div></Link>
     <Link href="/login/employee" className="group rounded-2xl border border-white/10 p-5 hover:border-emerald-400/50 hover:bg-white/[.04]"><div className="flex items-center gap-3"><span className="rounded-xl bg-emerald-500/15 p-3 text-emerald-300"><Users/></span><div><h3 className="font-semibold">Employee Login</h3><p className="text-sm text-white/45">Team member · Username or email</p></div><span className="ml-auto">→</span></div></Link>
    </div>
    <Link href="/login/legacy" className="mt-6 inline-flex items-center gap-2 text-xs text-white/35 hover:text-white/70"><ArrowLeft size={14}/> Existing MeetingAutomator admin login</Link>\n    <Link href="/workspace/setup" className="mt-3 block text-xs text-white/35 hover:text-white/70">First-time company setup →</Link>
   </div>
   <p className="mt-5 text-center text-xs text-white/25">Your workspace permissions are checked by the server.</p>
  </div>
 </main>
}
