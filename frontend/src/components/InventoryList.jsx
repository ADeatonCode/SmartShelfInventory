import React, { useState } from 'react'
import { useStore } from '../context/StoreContext'
import InventoryForm from './InventoryForm'

export default function InventoryList() {
  const { inventories, addInventory, updateInventory, deleteInventory } = useStore()
  const [editing, setEditing] = useState(null)
  const [creating, setCreating] = useState(false)

  async function handleSave(payload) {
    if (editing) {
      await updateInventory(editing.id, payload)
      setEditing(null)
    } else {
      await addInventory(payload)
      setCreating(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Inventory</h2>
        <div>
          <button className="px-3 py-1 bg-green-500 text-white rounded" onClick={()=>setCreating(true)}>Add item</button>
        </div>
      </div>

      {creating && (
        <InventoryForm onCancel={()=>setCreating(false)} onSaved={handleSave} />
      )}

      {editing && (
        <InventoryForm initial={editing} onCancel={()=>setEditing(null)} onSaved={handleSave} />
      )}

      <div className="space-y-2 mt-4">
        {inventories.length === 0 && <div>No items yet</div>}
        {inventories.map(item => (
          <div key={item.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{item.name}</div>
              <div className="text-sm text-gray-600">Qty: {item.quantity} • Categories: {item.categories?.map(c=>c.name).join(', ')} • Locations: {item.locations?.map(l=>l.name).join(', ')}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>setEditing(item)} className="px-2 py-1 bg-yellow-400 rounded">Edit</button>
              <button onClick={()=>{ if(confirm('Delete item?')) deleteInventory(item.id) }} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
