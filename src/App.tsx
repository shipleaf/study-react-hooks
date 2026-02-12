import { Routes, Route } from "react-router-dom";
import './App.css'
import UseCallback from "./pages/UseCallback";
import UseRef from "./pages/UseRef";
import List from "./pages/List";

function App() {

  return (
    <Routes>
      <Route path="/" element={<List />} />
      <Route path="/usecallback" element={<UseCallback />} />
      <Route path="/useref" element={<UseRef />} />
      {/* <Route path="/usecallback" element={<UseCallback />} /> */}
    </Routes>
  )
}

export default App
