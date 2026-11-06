const API_BASE = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '');
export const WORKSPACE_SESSION_KEY = 'meetingautomator-lead-workspace-session';
export type WorkspaceSession = {
  roleKey: 'WORKSPACE_ADMIN' | 'EMPLOYEE' | 'TEAM_LEAD' | 'MANAGER';
  companyId: number;
  companyName?: string;
  firebaseUid?: string;
  email?: string;
  accessToken?: string;
  employee?: {id:number;username:string;email:string;displayName:string;roleKey:string;teamId:number|null;mustChangePassword:boolean};
};
export function getWorkspaceSession(): WorkspaceSession|null {
  if(typeof window==='undefined') return null;
  try { return JSON.parse(localStorage.getItem(WORKSPACE_SESSION_KEY)||'null'); } catch { return null; }
}
export function setWorkspaceSession(s:WorkspaceSession){localStorage.setItem(WORKSPACE_SESSION_KEY,JSON.stringify(s));}
export function clearWorkspaceSession(){localStorage.removeItem(WORKSPACE_SESSION_KEY);}
export async function workspaceRequest<T>(path:string, options:RequestInit={}):Promise<T>{
 const session=getWorkspaceSession();
 let token=session?.accessToken;
 let firebaseUser:any=null;
 if(session?.roleKey==='WORKSPACE_ADMIN' && session.firebaseUid){
   const {getWorkspaceFirebaseAuth}=await import('@/lib/firebaseClient');
   firebaseUser=getWorkspaceFirebaseAuth().currentUser;
   if(!firebaseUser) throw new Error('Admin Firebase session has expired. Please sign in again.');
   token=await firebaseUser.getIdToken();
 }
 const request=async(currentToken?:string)=>{
   const headers=new Headers(options.headers);
   headers.set('Content-Type','application/json');
   if(currentToken) headers.set('Authorization',`Bearer ${currentToken}`);
   return fetch(`${API_BASE}/api/v1/lead-workspace${path}`,{...options,headers,cache:'no-store'});
 };
 let response=await request(token);
 if(response.status===401 && firebaseUser){
   token=await firebaseUser.getIdToken(true);
   response=await request(token);
 }
 const body=await response.json().catch(()=>({message:'Unexpected server response'}));
 if(response.status===401 && session?.roleKey!=='WORKSPACE_ADMIN'){
   clearWorkspaceSession();
   if(typeof window!=='undefined') window.dispatchEvent(new Event('workspace:session-expired'));
 }
 if(!response.ok) throw new Error(body.message||body.error||`Request failed (${response.status})`);
 return body as T;
}
