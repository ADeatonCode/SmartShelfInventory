import React, { useState } from 'react'
import { useStore } from '../context/StoreContext'

export default function LocationsList(){
  const { locations, addLocation, updateLocation, deleteLocation } = useStore()
  const [editing, setEditing] = useState(null)
  const [newName, setNewName] = useState('')

  async function create(){
    if (!newName.trim()) return
    await addLocation(newName.trim())
    setNewName('')
  }

  async function saveEdit(){
    if (!editing) return
    await updateLocation(editing.id, { name: editing.name })
    setEditing(null)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Locations</h2>
      <div className="flex gap-2 mb-4">
        <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="New location" className="px-2 py-1 border rounded" />
        <button onClick={create} className="px-3 py-1 bg-indigo-600 text-white rounded">Add</button>
      </div>

      <div className="space-y-2">
        {locations.map(c => (
          <div key={c.id} className="bg-white p-2 rounded flex justify-between">
            {editing?.id === c.id ? (
              <input value={editing.name} onChange={e=>setEditing({...editing, name: e.target.value})} />
            ) : (
              <div>{c.name}</div>
            )}
            <div className="flex gap-2">
              {editing?.id === c.id ? (
                <>
                  <button onClick={saveEdit} className="px-2 py-1 bg-green-500 rounded">Save</button>
                  <button onClick={()=>setEditing(null)} className="px-2 py-1 bg-gray-200 rounded">Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={()=>setEditing(c)} className="px-2 py-1 bg-yellow-400 rounded">Edit</button>
                  <button onClick={()=>{ if(confirm('Delete location?')) deleteLocation(c.id) }} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
