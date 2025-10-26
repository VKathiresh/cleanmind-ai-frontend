import Link from 'next/link'
export default function Navbar() {
  return (
    <nav className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="logo" className="w-10 h-10"/>
          <span className="font-semibold">CleanMind AI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
          <Link href="/clean" className="text-gray-600 hover:text-gray-900">Workspace</Link>
        </div>
      </div>
    </nav>
  )
}
