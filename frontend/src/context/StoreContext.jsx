import React, { createContext, useContext, useEffect, useState } from 'react'
import * as api from '../lib/api'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [inventories, setInventories] = useState([])
  const [categories, setCategories] = useState([])
  const [locations, setLocations] = useState([])

  useEffect(() => { api.getAll().then(({inventories, categories, locations}) => {
    setInventories(inventories)
    setCategories(categories)
    setLocations(locations)
  }) }, [])

  /* Inventory CRUD */
  const addInventory = async (item) => {
    const created = await api.addInventory(item)
    setInventories((s) => [created, ...s])
    return created
  }
  const updateInventory = async (id, patch) => {
    const updated = await api.updateInventory(id, patch)
    setInventories((s) => s.map(i => i.id === id ? updated : i))
    return updated
  }
  const deleteInventory = async (id) => {
    await api.deleteInventory(id)
    setInventories((s) => s.filter(i => i.id !== id))
  }

  /* Category CRUD */
  const addCategory = async (name) => {
    const created = await api.addCategory({ name })
    setCategories((s) => [created, ...s])
    return created
  }
  const updateCategory = async (id, patch) => {
    const updated = await api.updateCategory(id, patch)
    setCategories((s) => s.map(c => c.id === id ? updated : c))
    return updated
  }
  const deleteCategory = async (id) => {
    await api.deleteCategory(id)
    setCategories((s) => s.filter(c => c.id !== id))
  }

  /* Location CRUD */
  const addLocation = async (name) => {
    const created = await api.addLocation({ name })
    setLocations((s) => [created, ...s])
    return created
  }
  const updateLocation = async (id, patch) => {
    const updated = await api.updateLocation(id, patch)
    setLocations((s) => s.map(l => l.id === id ? updated : l))
    return updated
  }
  const deleteLocation = async (id) => {
    await api.deleteLocation(id)
    setLocations((s) => s.filter(l => l.id !== id))
  }

  return (
    <StoreContext.Provider value={{
      inventories, addInventory, updateInventory, deleteInventory,
      categories, addCategory, updateCategory, deleteCategory,
      locations, addLocation, updateLocation, deleteLocation
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)

