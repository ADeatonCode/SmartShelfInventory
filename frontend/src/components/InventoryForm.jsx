import React, { useEffect, useState } from 'react'
import TagSelect from './TagSelect'
import { useStore } from '../context/StoreContext'

export default function InventoryForm({ initial = null, onCancel, onSaved }) {
  const { categories, locations, addCategory, addLocation } = useStore()
  const [name, setName] = useState(initial?.name || '')
  const [quantity, setQuantity] = useState(initial?.quantity ?? 1)
  const [selectedCategories, setSelectedCategories] = useState(initial?.categories || [])
  const [selectedLocations, setSelectedLocations] = useState(initial?.locations || [])
  const [notes, setNotes] = useState(initial?.notes || '')

  useEffect(()=>{
    if (initial) {
      setName(initial.name || '')
      setQuantity(initial.quantity ?? 1)
      setSelectedCategories(initial.categories || [])
      setSelectedLocations(initial.locations || [])
      setNotes(initial.notes || '')
    }
  }, [initial])

  function save() {
    const payload = { name, quantity: Number(quantity), categories: selectedCategories, locations: selectedLocations, notes }
    onSaved(payload)
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <label className="block">Name
        <input value={name} onChange={e=>setName(e.target.value)} className="w-full px-2 py-1 border rounded mt-1" />
      </label>

      <label className="block mt-3">Quantity
        <input type="number" value={quantity} onChange={e=>setQuantity(e.target.value)} className="w-32 px-2 py-1 border rounded mt-1" />
      </label>

      <label className="block mt-3">Categories
        <TagSelect
          options={categories}
          value={selectedCategories}
          onChange={setSelectedCategories}
          onCreate={async (name)=>await addCategory(name)}
          placeholder="Type to find or add category"
        />
      </label>

      <label className="block mt-3">Locations
        <TagSelect
          options={locations}
          value={selectedLocations}
          onChange={setSelectedLocations}
          onCreate={async (name)=>await addLocation(name)}
          placeholder="Type to find or add location"
        />
      </label>

      <label className="block mt-3">Notes
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} className="w-full px-2 py-1 border rounded mt-1" />
      </label>

      <div className="mt-4 flex gap-2">
        <button onClick={save} className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
        <button onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
      </div>
    </div>
  )
}
