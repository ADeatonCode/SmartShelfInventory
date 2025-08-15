import React, { useState } from 'react'
import InventoryList from './components/InventoryList'
import CategoriesList from './components/CategoriesList'
import LocationsList from './components/LocationsList'
import Header from './components/Header'

export default function App() {
  const [route, setRoute] = useState('inventories')

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Header route={route} setRoute={setRoute} />
      <main className="mt-6">
        {route === 'inventories' && <InventoryList />}
        {route === 'categories' && <CategoriesList />}
        {route === 'locations' && <LocationsList />}
      </main>
    </div>
  )
}
