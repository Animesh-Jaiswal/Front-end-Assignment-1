import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers, setFilterCompany, setPage, setPageSize, setSearch, updateUser } from '../features/users/usersSlice'
import { EditIcon } from '../components/icons'

export default function Users() {
  const dispatch = useDispatch()
  const { items, status, error, page, pageSize, search, filterCompany } = useSelector(s => s.users)

  useEffect(() => { if (status === 'idle') dispatch(fetchUsers()) }, [status, dispatch])

  const companies = useMemo(() => ['all', ...Array.from(new Set(items.map(u => u.company?.name).filter(Boolean)))], [items])

  const filtered = items.filter(u => {
    const s = search.toLowerCase()
    const hit = u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s) || u.username.toLowerCase().includes(s)
    const companyOk = filterCompany === 'all' || u.company?.name === filterCompany
    return hit && companyOk
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const start = (page - 1) * pageSize
  const pageItems = filtered.slice(start, start + pageSize)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Users</h1>

      <div className="card flex flex-col gap-3">
        <div className="flex flex-col md:flex-row gap-2 md:items-center">
          <input className="input md:flex-1" placeholder="Search name, email, username" value={search} onChange={e => dispatch(setSearch(e.target.value))} />
          <select className="input md:w-60" value={filterCompany} onChange={e => dispatch(setFilterCompany(e.target.value))}>
            {companies.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="input md:w-32" value={pageSize} onChange={e => dispatch(setPageSize(Number(e.target.value)))}>
            {[5,10,20].map(n => <option key={n} value={n}>{n} / page</option>)}
          </select>
        </div>

        {status === 'loading' && <TableSkeleton />}
        {status === 'failed' && <div className="text-red-600">Error: {error}</div>}
        {status === 'succeeded' && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
              <thead className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider 
               text-gray-700 dark:text-gray-300">
                <tr>
                  <Th>Name</Th>
                  <Th>Email</Th>
                  <Th>Username</Th>
                  <Th>Company</Th>
                  <Th>Actions</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {pageItems.map(u => <UserRow key={u.id} user={u} onEdit={(v)=>dispatch(updateUser(v))} />)}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">Page {page} of {totalPages}</div>
          <div className="flex gap-2">
            <button className="btn" disabled={page<=1} onClick={()=>dispatch(setPage(page-1))}>Prev</button>
            <button className="btn" disabled={page>=totalPages} onClick={()=>dispatch(setPage(page+1))}>Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Th({ children }) { return <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider text-gray-600 dark:text-gray-300">{children}</th> }

function UserRow({ user, onEdit }) {
  const [open, setOpen] = useState(false)
  return (
    <tr>
      <td className="px-4 py-2 whitespace-nowrap">{user.name}</td>
      <td className="px-4 py-2 whitespace-nowrap">{user.email}</td>
      <td className="px-4 py-2 whitespace-nowrap">{user.username}</td>
      <td className="px-4 py-2 whitespace-nowrap"><span className="badge">{user.company?.name || '-'}</span></td>
      <td className="px-4 py-2 whitespace-nowrap">
        <button className="btn" onClick={()=>setOpen(true)}><EditIcon /> <span className="ml-1">Edit</span></button>
        {open && <EditModal user={user} onClose={()=>setOpen(false)} onSave={(u)=>{ onEdit(u); setOpen(false) }} />}
      </td>
    </tr>
  )
}

function EditModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({ name: user.name, email: user.email, username: user.username })
  const [saving, setSaving] = useState(false)
  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    await onSave({ ...user, ...form })
    setSaving(false)
  }
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="card w-full max-w-lg">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Edit User</h3>
          <button className="btn" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="label">Name</label>
            <input className="input" value={form.name} onChange={e=>setForm(f=>({...f, name: e.target.value}))} required />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={form.email} onChange={e=>setForm(f=>({...f, email: e.target.value}))} required />
          </div>
          <div>
            <label className="label">Username</label>
            <input className="input" value={form.username} onChange={e=>setForm(f=>({...f, username: e.target.value}))} required />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

function TableSkeleton() {
  return (
    <div className="animate-pulse space-y-2">
      {Array.from({ length: 5 }).map((_,i)=>(
        <div key={i} className="h-10 bg-gray-200 dark:bg-gray-800 rounded"></div>
      ))}
    </div>
  )
}
