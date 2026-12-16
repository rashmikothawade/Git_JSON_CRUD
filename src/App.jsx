
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Component/Navbar'
import Courses from './Pages/Courses'
import Students from './Pages/Students'
import User from './Pages/User'
import Products from './Pages/Products'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import AdminDashboard from './Pages/AdminDashboard'
import AddCourse from './Pages/AddCourse'
import UpdateForm from './Pages/UpdateForm'

function App() {

  return (
    <>
      <div className='MainDiv'>
        
        <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='' element={<Home/>}></Route>
          <Route path='/students' element={<Students/>}></Route>
          <Route path='/courses' element={<Courses/>}></Route>
          <Route path='/users' element={<User/>}></Route>
          <Route path='/products' element={<Products/>}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/admindashboard' element={<AdminDashboard/>}></Route>
          <Route path='/addCourse' element={<AddCourse/>}></Route>
          <Route path='/updateform/:id' element={<UpdateForm/>}></Route>
        </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
