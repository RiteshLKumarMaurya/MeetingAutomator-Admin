'use client';
import {FormEvent,useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';import {useQueryClient} from '@tanstack/react-query';
import {signInWithEmailAndPassword,signOut} from 'firebase/auth';
import {getWorkspaceFirebaseAuth} from '@/lib/firebaseClient';
import {setWorkspaceSession,clearWorkspaceSession} from '@/lib/workspaceApi';
import {useAuthStore} from '@/store/authStore';
export default function WorkspaceAdminLogin(){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const router=useRouter();const queryClient=useQueryClient();
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError('');
  try{const auth=getWorkspaceFirebaseAuth();const cred=await signInWithEmailAndPassword(auth,email.trim(),password);const token=await cred.user.getIdToken();
   const api=(process.env.NEXT_PUBLIC_API_URL||'').replace(/\/$/,'');
   const res=await fetch(`${api}/api/v1/lead-workspace/auth/admin`,{method:'POST',headers:{Authorization:`Bearer ${token}`}});
   const data=await res.json();if(!res.ok)throw new Error(data.message||'This Firebase account is not linked to a workspace admin.');
   queryClient.clear();clearWorkspaceSession();setWorkspaceSession({roleKey:'WORKSPACE_ADMIN',companyId:data.companyId,companyName:data.companyName,firebaseUid:cred.user.uid,email:cred.user.email||email});
   useAuthStore.getState().setAuth({id:data.companyId,email:data.email||cred.user.email,phone:null,fullName:data.companyName,mediaProfile:null,blocked:false,roleName:'ROLE_ADMIN',settings:null,webLinks:[],addresses:[]} as any,token,'workspace-firebase');
   router.replace('/workspace/admin');
  }catch(err:any){setError(err.message||'Login failed.');try{await signOut(getWorkspaceFirebaseAuth())}catch{}}
  finally{setBusy(false)}
 }
 return <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[.04] p-8"><Link href="/login" className="text-sm text-white/40">← Login options</Link><h1 className="mt-5 text-2xl font-semibold">Company Admin</h1><p className="mt-2 mb-6 text-sm text-white/45">Sign in using your company Firebase email and password.</p>{error&&<p role="alert" className="mb-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}<label className="mb-4 block text-sm">Email<input required type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-black/20 px-4"/></label><label className="mb-6 block text-sm">Password<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-black/20 px-4"/></label><button disabled={busy} className="h-12 w-full rounded-xl bg-blue-600 font-semibold disabled:opacity-50">{busy?'Signing in…':'Sign in as Admin'}</button></form></main>
}
