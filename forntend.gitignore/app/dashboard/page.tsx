'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const [file, setFile] = useState<File | null>(null)
  const [fileId, setFileId] = useState('')
  const router = useRouter()

  const handleUpload = async () => {
    if (!file) { alert('Select a file first'); return }
    const form = new FormData()
    form.append('file', file)
    // NOTE: update backend URL after deploying backend
    const res = await fetch('http://localhost:8000/upload', { method: 'POST', body: form })
    const data = await res.json()
    if (data.file_id) {
      setFileId(data.file_id)
      alert('Uploaded successfully')
      // navigate to clean page with fileId as query param
      router.push('/clean?fileId=' + data.file_id)
    } else {
      alert('Upload failed')
    }
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="text-gray-600">demo@example.com</div>
      </header>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-medium mb-4">Upload Dataset</h2>
        <input type="file" accept=".csv,.xlsx" onChange={e => setFile(e.target.files?.[0] || null)} className="mb-4" />
        <div className="flex gap-2">
          <button onClick={handleUpload} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Upload</button>
          <button onClick={()=>router.push('/clean')} className="bg-gray-200 px-4 py-2 rounded">Go to Clean Workspace</button>
        </div>
        {fileId && <p className="mt-4 text-sm text-gray-600">Uploaded File ID: {fileId}</p>}
      </div>
    </div>
  )
}
