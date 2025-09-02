import { useDispatch, useSelector } from 'react-redux'
import { setDarkMode, setNotifications } from '../features/theme/themeSlice'

export default function Settings() {
  const dispatch = useDispatch()
  const { darkMode, notifications } = useSelector(s => s.theme)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="card space-y-4">
        <section>
          <h2 className="font-semibold mb-2">Appearance</h2>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={darkMode} onChange={e => dispatch(setDarkMode(e.target.checked))} />
            <span>Dark mode</span>
          </label>
        </section>
        <section>
          <h2 className="font-semibold mb-2">Notifications</h2>
          <div className="grid sm:grid-cols-3 gap-2">
            <Toggle label="Email" checked={notifications.email} onChange={v=>dispatch(setNotifications({ email: v }))} />
            <Toggle label="SMS" checked={notifications.sms} onChange={v=>dispatch(setNotifications({ sms: v }))} />
            <Toggle label="Push" checked={notifications.push} onChange={v=>dispatch(setNotifications({ push: v }))} />
          </div>
        </section>
      </div>
    </div>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-800">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
    </label>
  )
}
