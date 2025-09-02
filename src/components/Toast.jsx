import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearToast } from '../features/users/usersSlice'

export default function Toasts() {
  const dispatch = useDispatch()
  const toast = useSelector(s => s.users.toast)

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => dispatch(clearToast()), 2500)
    return () => clearTimeout(id)
  }, [toast, dispatch])

  if (!toast) return null
  const color = toast.type === 'error' ? 'bg-red-600' : 'bg-green-600'
  return (
    <div className="fixed top-4 right-4 z-50">
      <div className={`${color} text-white px-4 py-2 rounded-xl shadow`}>{toast.message}</div>
    </div>
  )
}
