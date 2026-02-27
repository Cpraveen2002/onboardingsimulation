
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from "react";
import Top from "./components/Top";
import Layout from "./components/Layout";
import { Content } from "./components/content";
import { Login } from "./components/login";
import Team from './components/Team';
import Compliance from './components/Compliance';
function App() {
  const [isLoggin, setisLoggin] = useState(false);
  return (
    <BrowserRouter>
      <div className="flex flex-col w-full items-center">
        <Top isLoggin={isLoggin}/>
        <Routes> 
          <Route path="/" element={<Login isLoggin={isLoggin} setisLoggin={setisLoggin}/>} />
            <Route element={<Layout />}>
          <Route path="/content" element={<Content setisLoggin={setisLoggin}/>} />
          <Route path="/myteam" element={<Team/>}/>
          <Route path='/compliance' element={<Compliance/>}/>
        </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
