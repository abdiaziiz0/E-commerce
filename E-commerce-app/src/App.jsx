import React from 'react'
import { useState } from 'react'
import {BrowserRouter, Routes , Route} from 'react-router-dom'
import Header from './pages/Header'
import About from './pages/About'
import Product from './pages/product'
import Category from './pages/Category'
import Describtion from './pages/Describtion'


function App() {
  return (
        <>
        <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<About />} />
          <Route path='/product' element={<Product />} />
          <Route path='/category' element={<Category />} />
          <Route path='/discribtion' element={<Describtion />} />
        </Routes>
        </BrowserRouter>
        
        </>
  )
}

export default App
