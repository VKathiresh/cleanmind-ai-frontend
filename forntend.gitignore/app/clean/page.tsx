'use client'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

export default function CleanPage() {
  const params = useSearchParams()
  const fileIdFromQuery = params?.get('fileId') || ''
  const [fileId, setFileId] = useState(fileIdFromQuery)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([])
  const [cleanedData, setCleanedData] = useState<string[][]>([])

  useEffect(()=> {
    if (fileIdFromQuery) setFileId(fileIdFromQuery)
  }, [fileIdFromQuery])

  const handleSend = async () => {
    if (!input.trim()) return
    if (!fileId) { alert('No fileId. Upload a file first from Dashboard.'); return }
    const userMsg = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')

    try {
      // 1. Parse instruction via backend AI endpoint
      const parseRes = await fetch('http://localhost:8000/parse-instructions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: input })
      })
      const parseData = await parseRes.json()
      const plan = parseData.plan

      // 2. Send /clean request
      const form = new FormData()
      form.append('file_id', fileId)
      form.append('instructions', plan)

      const cleanRes = await fetch('http://localhost:8000/clean', { method: 'POST', body: form })
      const cleanData = await cleanRes.json()

      setMessages(prev => [...prev, { role: 'assistant', content: 'Dataset cleaned successfully.' }])

      // 3. Fetch cleaned CSV for preview
      const downloadUrl = 'http://localhost:8000' + cleanData.download_url
      const preview = await fetch(downloadUrl)
      const text = await preview.text()
      const rows = text.split('\n').map(r => r.split(','))
      setCleanedData(rows)
    } catch (err) {
      console.error(err)
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error cleaning dataset.' }])
    }
  }

  const handleDownload = () => {
    if (!cleanedData.length) return
    const csv = cleanedData.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'cleaned_data.csv'
    a.click()
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Data Cleaning Workspace</h1>
        <div className="text-gray-600">demo@example.com</div>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow flex flex-col">
          <h2 className="text-lg font-medium mb-3">Chat</h2>
          <div className="flex-1 border rounded p-3 mb-3 h-64 overflow-auto">
            {messages.map((m, i) => (
              <div key={i} className={m.role==='user' ? 'text-right mb-2' : 'text-left mb-2'}>
                <div className={(m.role==='user' ? 'bg-blue-600 text-white inline-block px-3 py-2 rounded' : 'bg-gray-200 inline-block px-3 py-2 rounded')}>
                  {m.content}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 border px-3 py-2 rounded" placeholder="e.g., remove duplicates, fill missing ages with median" />
            <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-medium mb-3">Preview Cleaned Data</h2>
          <div className="overflow-auto max-h-96 border rounded p-2">
            <table className="min-w-full table-auto border-collapse">
              <tbody>
                {cleanedData.length ? cleanedData.map((row, i) => (
                  <tr key={i} className="border-b">
                    {row.map((cell, j) => <td key={j} className="px-2 py-1 border">{cell}</td>)}
                  </tr>
                )) : <tr><td className="text-gray-500">No cleaned data yet. Send a command to start.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="mt-4">
            <button onClick={handleDownload} className="bg-green-600 text-white px-4 py-2 rounded">Download Cleaned CSV</button>
          </div>
        </div>
      </div>
    </div>
  )
}
