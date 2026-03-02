import React, { useState } from 'react'
import axios from 'axios'

export default function Soil(){
  const [form, setForm] = useState({N:90,P:42,K:43,temperature:21,humidity:80,ph:6.5,rainfall:200})
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const onChange = (k,v) => setForm({...form, [k]: parseFloat(v) })

  const submit = async (e) => {
    e?.preventDefault()
    setLoading(true)
    setResult(null)
    try {
      const res = await axios.post('/api/predict', form)
      setResult(res.data)
    } catch (err) {
      setResult({ error: err.response?.data?.detail || err.message })
    }
    setLoading(false)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Soil Analysis & Crop Recommendation</h1>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded-lg shadow-sm mb-6">
        {[
          {k:'N', label:'Nitrogen (N)'},
          {k:'P', label:'Phosphorous (P)'},
          {k:'K', label:'Potassium (K)'},
          {k:'temperature', label:'Temperature (°C)'},
          {k:'humidity', label:'Humidity (%)'},
          {k:'ph', label:'pH'},
          {k:'rainfall', label:'Rainfall (mm)'}
        ].map(f => (
          <div key={f.k}>
            <label className="text-gray-600">{f.label}</label>
            <input type="number" step="any" value={form[f.k]} onChange={e=>onChange(f.k,e.target.value)} className="w-full p-2 border rounded mt-1" />
          </div>
        ))}
        <div className="md:col-span-2 flex gap-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded" type="submit" disabled={loading}>{loading ? 'Checking...' : 'Recommend Crop'}</button>
          <button type="button" className="px-4 py-2 border rounded" onClick={()=>setForm({N:'',P:'',K:'',temperature:'',humidity:'',ph:'',rainfall:''})}>Clear</button>
        </div>
      </form>

      {result && (
        <div className="bg-white p-4 rounded-lg shadow-sm">
          {result.error ? (
            <div className="text-red-500">{result.error}</div>
          ) : (
            <>
              <h2 className="text-2xl font-semibold">Recommended crop: <span className="text-green-700">{result.recommended_crop}</span></h2>
              {result.probabilities && (
                <div className="mt-3">
                  <h3 className="text-sm text-gray-600 mb-2">Probabilities</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {Object.entries(result.probabilities).map(([c, p]) => (
                      <li key={c} className="bg-gray-50 p-2 rounded">{c}: {(p*100).toFixed(1)}%</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}