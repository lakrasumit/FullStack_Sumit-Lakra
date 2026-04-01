import './App.css'
import Auth from '../Components/Authentication/Auth.jsx';
import { Routes, Route} from "react-router-dom";
import Dashboard from '../Components/Dashboard/Dashboard.jsx';

function App() {

  return (
    <Routes>
      <Route path='/' element={<Auth/>}/>
      <Route path="/login" element={<Auth />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App;
