import React from 'react'
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {
    let register=useNavigate();
    let addcourse=useNavigate();
    let viewStudent=useNavigate();

    function onAddStudent(){
        register('/register');
    }
    function onAddCourse(){
        addcourse('/addCourse');
    }
    function onViewStudent(){
        viewStudent('/students');
    }

  return (
   <>
   <div className='admindiv'>
    <h1>Admin DashBoard</h1>
    <div className='btndiv'>
        <br/> <br/>
        <button onClick={onAddStudent}>Add Student</button>
        <button onClick={onAddCourse}>Add Course</button>
        <button onClick={onViewStudent}>View All Student</button>
        <br/> <br/>
    </div>
    </div>
   </>
  )
}

export default AdminDashboard