import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login.jsx';
import SignUp from './pages/SignUp.jsx';
import Dashboard from './pages/Dashboard.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login></Login>} />
      <Route path="/signup" element={<SignUp></SignUp>} />
      <Route path="/dashboard" element={<Dashboard></Dashboard>} />
    </Routes>
  );
}

export default App;