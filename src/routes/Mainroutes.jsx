import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from '../pages/Home'
import Reciepes from '../pages/Reciepes'
import About from '../pages/About'
import Create from '../pages/Create'
import SingleReciepe from '../pages/SingleReciepe'

const Mainroutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/reciepes' element={<Reciepes/>}></Route>
        <Route path='/reciepes/details/:id' element={<SingleReciepe/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/create' element={<Create/>}></Route>


       
    </Routes>

  )
}

export default Mainroutes
