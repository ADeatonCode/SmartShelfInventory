import React, { useMemo, useState } from 'react'

// A simple multi-select with create-on-the-fly support. No external deps.
export default function TagSelect({ options = [], value = [], onChange, placeholder='Type to search', allowCreate = true, onCreate }) {
  const [input, setInput] = useState('')
  const [open, setOpen] = useState(false)

  const selectedIds = useMemo(() => new Set(value.map(v => v.id)), [value])
  const filtered = useMemo(() => {
    const q = input.trim().toLowerCase()
    return options.filter(o => !selectedIds.has(o.id) && o.name.toLowerCase().includes(q))
  }, [options, input, selectedIds])

  function addOption(option) {
    onChange([...value, option])
    setInput('')
    setOpen(false)
  }

  async function handleCreate(name) {
    if (!onCreate) return
    const created = await onCreate(name)
    addOption(created)
  }

  return (
    <div className="relative">
      <div className="flex flex-wrap gap-2 mb-1">
        {value.map(v => (
          <span key={v.id} className="chip">
            <span>{v.name}</span>
            <button aria-label={`remove-${v.id}`} onClick={() => onChange(value.filter(x => x.id !== v.id))} className="ml-2">✕</button>
          </span>
        ))}
      </div>
      <input
        value={input}
        onChange={e=>{setInput(e.target.value); setOpen(true)}}
        onFocus={()=>setOpen(true)}
        onKeyDown={async (e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            const match = filtered[0]
            if (match) addOption(match)
            else if (allowCreate && input.trim()) await handleCreate(input.trim())
          }
          if (e.key === 'Escape') setOpen(false)
        }}
        placeholder={placeholder}
        className="w-full px-3 py-2 border rounded"
      />

      {open && (
        <div className="absolute z-10 w-full bg-white border rounded mt-1 max-h-48 overflow-auto">
          {filtered.map(opt => (
            <div key={opt.id} onMouseDown={(e)=>{e.preventDefault(); addOption(opt)}} className="px-3 py-2 hover:bg-gray-100 cursor-pointer">{opt.name}</div>
          ))}
          {filtered.length === 0 && allowCreate && input.trim() !== '' && (
            <div onMouseDown={(e)=>{e.preventDefault(); handleCreate(input.trim())}} className="px-3 py-2 hover:bg-gray-100 cursor-pointer">Add "{input.trim()}"</div>
          )}
        </div>
      )}
    </div>
  )
}

