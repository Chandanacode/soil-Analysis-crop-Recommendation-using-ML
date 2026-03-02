import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from '../components/Card'

export default function Market(){
  const [data, setData] = useState(null)
  useEffect(() => {
    axios.get('/api/market-prices').then(res => {
      const d = res.data.prices || res.data
      setData(d)
    }).catch(err => {
      console.error(err)
    })
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Market Prices</h1>
      {!data && <div>Loading...</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data && data.map((item, idx) => (
          <Card key={idx} title={item.crop} value={`₹${item.price} ${item.unit || ''}`} small>
            <div className={`mt-2 text-sm ${item.change_percent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {item.change_percent >= 0 ? '▲' : '▼'} {item.change_percent}%
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
