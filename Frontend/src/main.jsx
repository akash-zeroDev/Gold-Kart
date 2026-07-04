import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Route, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Rings from './components/products/rings.jsx'
import Home from './components/Home.jsx'
import Bracelets from './components/products/Bracelets.jsx'
import Earrings from './components/products/Earrings.jsx'
import Chains from './components/products/Chains.jsx'
import JewellerySets from './components/products/JewellerySets.jsx'
import Necklaces from './components/products/Necklaces.jsx'
import Login from './components/Login.jsx'
import Register from "./components/Register.jsx"
import { AuthProvider } from './components/AuthContext.jsx'
const Router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path='/' element={<Layout />}>
      <Route index element={<Home year={2025} />} />

      <Route path='rings' element={<Rings />} />
      <Route path='bracelets' element={<Bracelets/>}/>
      <Route path='necklaces' element={<Necklaces/>}/>
      <Route path='earrings' element={<Earrings/>}/>
      <Route path='chains' element={<Chains/>}/>
      <Route path='jewellery-sets' element={<JewellerySets/>}/>
    </Route>
      <Route path='login' element={<Login/>}/>
      <Route path='register' element={<Register/>}/>
    </>
   
  )
)


createRoot(document.getElementById('root')).render(

  <StrictMode>
    <AuthProvider>

    <RouterProvider router={Router} />
    </AuthProvider>
  </StrictMode>,
)
