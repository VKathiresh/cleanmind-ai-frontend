import Link from 'next/link'

export default function WelcomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <img src="/logo.png" alt="CleanMind AI" className="w-32 h-32 mb-6" />
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to CleanMind AI</h1>
      <p className="text-gray-600 text-center mb-8 max-w-xl">
        An AI-powered assistant to clean, standardize and prepare your datasets quickly.
      </p>
      <Link href="/login">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition">
          Next →
        </button>
      </Link>
    </div>
  )
}
