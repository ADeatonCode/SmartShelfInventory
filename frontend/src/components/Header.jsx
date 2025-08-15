import React from 'react'

export default function Header({ route, setRoute }) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">SmartShelf</h1>
      <nav className="space-x-3">
        <button className={`px-3 py-1 rounded ${route==='inventories'? 'bg-indigo-600 text-white' : 'bg-white'}`} onClick={()=>setRoute('inventories')}>Inventories</button>
        <button className={`px-3 py-1 rounded ${route==='categories'? 'bg-indigo-600 text-white' : 'bg-white'}`} onClick={()=>setRoute('categories')}>Categories</button>
        <button className={`px-3 py-1 rounded ${route==='locations'? 'bg-indigo-600 text-white' : 'bg-white'}`} onClick={()=>setRoute('locations')}>Locations</button>
      </nav>
    </header>
  )
}
