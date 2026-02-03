import React from "react"
import HomePage from "./Pages/HomePage"
import { BrowserRouter, Routes, Route} from "react-router-dom"

function App() {


  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
