    import './App.css'
    import {Routes,Route,BrowserRouter} from 'react-router-dom'
    import Signup from './pages/Signup'
    import Login from './pages/Login'
    import LandingPage from './pages/LandingPage'
    function App() {


      return (
        <BrowserRouter>
        <Routes>
          <Route path='/' element={<LandingPage/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
        </Routes>
        </BrowserRouter>
      )
    }

    export default App
