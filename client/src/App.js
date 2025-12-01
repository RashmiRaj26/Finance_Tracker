import {Navigate, Route,Routes} from 'react-router-dom'
// import './App.css';
import HomePage from './pages/HomePage';
import Register from './pages/Register';
import Login from './pages/Login';

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<ProtectedRoutes><HomePage></HomePage></ProtectedRoutes>}></Route>
      <Route path="/register" element={<Register></Register>}></Route>
      <Route path='/login' element={<Login></Login>}></Route>
    </Routes>
    </>
  );
}
export function ProtectedRoutes(props){
  if(localStorage.getItem('user')){
    return props.children
  }else{
    return <Navigate to="/login"></Navigate>
  }
}
export default App;
