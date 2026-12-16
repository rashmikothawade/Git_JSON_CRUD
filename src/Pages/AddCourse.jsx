import axios from 'axios';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

function AddCourse() {
    let{register,handleSubmit}=useForm();
  async  function onAddCourse(data){
      await  axios.post('http://localhost:3000/courses',data);
      alert("Course Added Successfully..!!!");
    }
  return (
   <>
   <div className='courseformdiv'>
    <h1>Add Course</h1><br/><br/>
   <form onSubmit={handleSubmit(onAddCourse)}>
    Course Name : <input type='text'{...register('cname')}></input><br/><br/>
    Fees : <input type='number' {...register('fees')}></input><br/><br/>
    Duration : <input type='text' {...register('duration')}></input><br/><br/>
    <button>ADD COURSE</button>
   </form>
   </div>
   </>
  )
}

export default AddCourse