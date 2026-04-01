import { Routes, Route } from "react-router-dom";
import Portfolio from "./components/home"; 

// Change "./pages/..." to "./page/..." as per your folder name
import JeeMasterHome from "./page/JeeMasterHome"; 
import Dhabahome from "./page/Dhabahome";
import GenralHome from "./page/GenralHome"


function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/jeemaster" element={<JeeMasterHome />} />
      <Route path="*" element={<Portfolio />} />
      <Route path="/dhaba" element={<Dhabahome/>} />
      <Route path="/store" element={<GenralHome/>}/>
      
    </Routes>
  );
}

export default App;