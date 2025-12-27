import { useState } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Users from "./components/user";
import home from "./components/home";
function App() {
return (
  <BrowserRoute>
  <Routes>
   <Route path="/" elements={<home/>}/>

    <Route path="/users" elements={<Users/>}/> 

  </Routes>
  
  </BrowserRoute>
);


}

export default App
