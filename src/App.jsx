import { useEffect, useState } from 'react'
import './App.css'
import { CryptoTable } from './components/CryptoTable'
import { Route, Routes } from 'react-router-dom'
import { CryptoDetail } from './components/CryptoDetail'


// OUR GOAL

// Fetch the crypto information from the API
// https://api.coingecko.com/api/v3/coins/markets/?vs_currency=cad

// Use a UI library to show data in the table 
// 
function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<CryptoTable />} />
        <Route path='/detail/:id' element={<CryptoDetail />} />
      </Routes>
    </div>
  )
}

export default App
