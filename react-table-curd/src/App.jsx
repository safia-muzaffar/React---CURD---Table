import React from 'react'
import BasicTable from './Components/Table'
import Home from './Screen/Home'
import { Route, Routes } from 'react-router-dom'
import AddUser from './Screen/AddUser'
import Edit from './Screen/Edit'

const App = () => {
  return (
   <>
  <Routes>"
    <Route path="/" element={<Home />}/>
    <Route path="/adduser" element={<AddUser/>}/>
    <Route path='/edit/:id' element={<Edit/>}/>



  </Routes>

   </>
  )
}

export default App
