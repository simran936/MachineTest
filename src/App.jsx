import React from 'react'
import { BrowserRouter,Routes,Route } from "react-router-dom";
import List from './components/list';
import Detail from './components/detail';
import "bootstrap/dist/css/bootstrap.min.css"


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<List/>}/>
        <Route path="/detail/:id" element={<Detail/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App