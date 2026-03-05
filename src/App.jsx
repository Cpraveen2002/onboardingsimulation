
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from "react";
import Top from "./components/Top";
import Layout from "./components/Layout";
import { Content } from "./features/hrOperations/content";
import { Login } from "./components/login";
import Team from './features/myTeam/Team';
import Compliance from './features/complianceHub/Compliance';
import GovernanceConsole from './features/governance/GovernanceConsole';
import Aiinsights from './features/aiInsights/Aiinsights';
import Global from './features/globalOverview/Global';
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
          <Route path='/governanceconsole' element={<GovernanceConsole/>}/>|
          <Route path='/aiinsights' element={<Aiinsights/>}/>
          <Route path='/global' element={<Global/>}/>
        </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
