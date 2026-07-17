import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { logout } from '@/features/auth/authSlice'

function ProfilePage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const email = useAppSelector((state) => state.auth.email) ?? 'student@universe.test'
  const [fullName, setFullName] = useState(email.split('@')[0])
  const [university, setUniversity] = useState('My University')
  const [saved, setSaved] = useState(false)
  const [showDeactivate, setShowDeactivate] = useState(false)
  const [confirmation, setConfirmation] = useState('')

  function saveProfile(event: FormEvent) {
    event.preventDefault()
    setSaved(true)
  }

  function signOut() {
    dispatch(logout())
    navigate('/')
  }

  function deactivateAccount() {
    if (confirmation !== 'DELETE') return
    // This will call the permanent account deletion API once the backend is connected.
    dispatch(logout())
    navigate('/')
  }

  return (
    <div className="dashboard-tint mx-auto max-w-4xl rounded-3xl px-5 py-10 md:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Account settings</p>
      <h1 className="mt-2 text-3xl font-bold">Your profile</h1>
      <p className="mt-3 text-slate-400">Manage the information shown with your listings and your account preferences.</p>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-4"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-2xl font-bold text-slate-950">{fullName.charAt(0).toUpperCase()}</div><div><h2 className="text-xl font-bold">{fullName}</h2><p className="text-sm text-slate-400">{email}</p><span className="mt-2 inline-block rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">Mock account · Active</span></div></div>
      </section>

      <form onSubmit={saveProfile} className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6"><div className="flex items-center justify-between"><div><h2 className="text-xl font-bold">Personal information</h2><p className="mt-1 text-sm text-slate-400">This appears on your marketplace listings.</p></div>{saved && <span className="text-sm font-medium text-emerald-400">Saved locally</span>}</div><div className="mt-6 grid gap-5 sm:grid-cols-2"><div><label className="mb-1 block text-sm font-medium text-slate-300">Full name</label><input required value={fullName} onChange={(event) => { setFullName(event.target.value); setSaved(false) }} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-emerald-500" /></div><div><label className="mb-1 block text-sm font-medium text-slate-300">University</label><input value={university} onChange={(event) => { setUniversity(event.target.value); setSaved(false) }} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-emerald-500" /></div><div className="sm:col-span-2"><label className="mb-1 block text-sm font-medium text-slate-300">Email address</label><input disabled value={email} className="w-full cursor-not-allowed rounded-lg border border-slate-800 bg-slate-950 px-3 py-2.5 text-slate-500" /><p className="mt-1 text-xs text-slate-500">Email changes will be supported when the backend is connected.</p></div></div><button type="submit" className="mt-6 rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400">Save changes</button></form>

      <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6"><h2 className="text-xl font-bold">Session</h2><p className="mt-1 text-sm text-slate-400">Sign out from this browser. You can log back in at any time.</p><button type="button" onClick={signOut} className="mt-5 rounded-lg border border-slate-600 px-5 py-2.5 font-semibold text-white hover:border-slate-400">Log out</button></section>

      <section className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/5 p-6"><h2 className="text-xl font-bold text-red-300">Danger zone</h2><p className="mt-1 max-w-2xl text-sm leading-6 text-slate-300">Permanently delete your account, profile, and listings. This action cannot be undone. In mock mode this only signs you out; the real deletion will be connected to the backend later.</p><button type="button" onClick={() => setShowDeactivate(true)} className="mt-5 rounded-lg border border-red-400/60 px-5 py-2.5 font-semibold text-red-300 hover:bg-red-500/10">Deactivate and delete account</button></section>

      {showDeactivate && <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/80 px-5"><div role="dialog" aria-modal="true" className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl"><h2 className="text-xl font-bold text-red-300">Delete account permanently?</h2><p className="mt-3 text-sm leading-6 text-slate-300">This cannot be undone. Type <strong className="text-white">DELETE</strong> to confirm.</p><input autoFocus value={confirmation} onChange={(event) => setConfirmation(event.target.value)} className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-red-400" placeholder="DELETE" /><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => { setShowDeactivate(false); setConfirmation('') }} className="rounded-lg px-4 py-2 text-slate-300 hover:text-white">Cancel</button><button type="button" disabled={confirmation !== 'DELETE'} onClick={deactivateAccount} className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-40">Delete permanently</button></div></div></div>}
    </div>
  )
}

export default ProfilePage
