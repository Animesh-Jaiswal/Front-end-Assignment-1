export default function Dashboard() {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card">
        <div className="text-sm text-gray-500">Users</div>
        <div className="text-3xl font-semibold">10</div>
      </div>
      <div className="card">
        <div className="text-sm text-gray-500">Active</div>
        <div className="text-3xl font-semibold">8</div>
      </div>
      <div className="card">
        <div className="text-sm text-gray-500">Errors</div>
        <div className="text-3xl font-semibold">0</div>
      </div>
    </div>
  )
}
