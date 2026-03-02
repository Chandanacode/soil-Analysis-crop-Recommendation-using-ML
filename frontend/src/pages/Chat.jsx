import React, { useState } from 'react'
import axios from 'axios'

export default function Chat(){
  const [messages, setMessages] = useState([{from:'bot', text:"Hi — I'm AgroAssist. Ask me about crop recommendations, soil, weather or market prices."}])
  const [text, setText] = useState('')

  const send = async (e) => {
    e?.preventDefault()
    if(!text) return
    setMessages(m => [...m, {from:'user', text}])
    const user = text
    setText('')
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/chat', { message: user })
      setMessages(m => [...m, {from:'bot', text:res.data.reply}])
    } catch (err) {
      setMessages(m => [...m, {from:'bot', text:'Chat failed — try again later.'}])
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">AI Assistant</h1>
      <div className="bg-white p-4 rounded-lg shadow-sm min-h-[300px] mb-4">
        {messages.map((m,i) => (
          <div key={i} className={`mb-3 ${m.from === 'user' ? 'text-right' : ''}`}>
            <div className={`inline-block p-3 rounded-lg ${m.from === 'user' ? 'bg-green-50 text-green-800' : 'bg-green-100 text-green-900'}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={send} className="flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} className="flex-1 p-2 border rounded-lg" placeholder="Ask about crop, soil or weather..." />
        <button className="bg-green-600 text-white px-4 rounded-lg">Send</button>
      </form>
    </div>
  )
}
