//import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppContextProvider } from './context/appcontext'
import{ClerkProvider} from '@clerk/react'

const PUBLISHABLE_KEY =import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
if(!PUBLISHABLE_KEY){
  throw new Error("missing pulishable key")
}


//import {BrowserRouter} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <ClerkProvider publishablekey={PUBLISHABLE_KEY} afterSignoutUrl="/">
  <BrowserRouter>
   <AppContextProvider><App /></AppContextProvider>
  </BrowserRouter>,
  </ClerkProvider>,
)
