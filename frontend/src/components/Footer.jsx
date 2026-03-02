import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t py-6 mt-8">
      <div className="max-w-6xl mx-auto px-6 text-sm text-gray-500">© {new Date().getFullYear()} AgroTech</div>
    </footer>
  )
}
