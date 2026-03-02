import React, { useState } from 'react'
import axios from 'axios'
import Card from '../components/Card'

export default function Weather(){
  const [city, setCity] = useState('')
  const [data, setData] = useState(null)
  const [err, setErr] = useState(null)

  async function getWeather(e) {
    e?.preventDefault()
    setErr(null)
    try {
      const res = await axios.get('/api/weather', { params: { city } })
      setData(res.data)
    } catch (error) {
      setErr(error.response?.data?.detail || error.message)
      setData(null)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="col-span-2">
        <h1 className="text-3xl font-bold mb-4">Weather Forecast</h1>
        <form onSubmit={getWeather} className="flex gap-2 mb-6">
          <input value={city} onChange={e=>setCity(e.target.value)} placeholder="Enter city e.g. Bangalore" className="flex-1 p-2 border rounded-lg" />
          <button className="bg-green-600 text-white px-4 rounded-lg">Get Forecast</button>
        </form>

        {err && <div className="text-red-500 mb-4">{err}</div>}

        {data && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card title="Temperature" value={`${data.main.temp} °C`} />
            <Card title="Humidity" value={`${data.main.humidity} %`} />
            <Card title="Condition" value={data.weather[0].description} />
          </div>
        )}
      </div>

      <aside className="bg-white p-4 rounded-2xl shadow-sm">
        <h3 className="font-semibold mb-3">3-Day Forecast</h3>
        <p className="text-sm text-gray-500">Detailed 3-day forecast integration can be added using OpenWeatherMap OneCall API.</p>
      </aside>
    </div>
  )
}
