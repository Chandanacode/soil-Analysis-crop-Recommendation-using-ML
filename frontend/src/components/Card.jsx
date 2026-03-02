import React from 'react'

export default function Card({ title, value, children, small }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="text-sm text-gray-400">{title}</div>
      <div className={`mt-3 font-semibold ${small ? 'text-lg' : 'text-2xl'}`}>{value}</div>
      {children}
    </div>
  )
}
