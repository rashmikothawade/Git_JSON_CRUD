import axios from 'axios';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom';

function UpdateForm() {

    let{register,handleSubmit,setValue,formState:{errors}}=useForm();
    let id=useParams();
    let navigate =useNavigate();

    useEffect(()=>{
        axios.get('http://localhost:3000/students/'+id.id)
        .then((res)=>{
            console.log(res.data);
            for(let s in res.data){
                setValue(s,res.data[s])
            }
        }).catch((errors)=>console.error(errors))
    },[]);

    function onUpdate(data){
        axios.put('http://localhost:3000/students/'+id.id,data);
       alert("Data Updated Successfully..!!");
        navigate('/admindashboard')
    }
    
  return (
    <>
    
        
        <form onSubmit={handleSubmit(onUpdate)}>
            <h1>Update Form</h1><br/><br/>
                Name : <input type="text" placeholder="Enter Your Name" {...register('name')} />
                {errors.name && <span className="error-popup">{errors.name.message}</span>}<br /><br />
                Email : <input type="text" placeholder="Enter Your Email" {...register('email')} /><br /><br />
                Password : <input type="password" placeholder="Enter Your Password" {...register('password')} /><br /><br />
                Contact : <input type="text" placeholder="Enter Your Contact" {...register('contact', { required: "Contact is Required", pattern: /[6-9]{1}[0-9]{9}/ })} />
                {errors.contact && <span className="error-popup">{errors.contact.message}</span>}<br /><br />
                Gender : <input type="radio" value={'female'}{...register('gender')} />Female
                <input type="radio" value={'male'}{...register('gender')} />Male<br /><br />
                Courses :<input type="checkbox" {...register('course')} value={'java'} /> Java 
                <input type="checkbox" {...register('course')} value={'spring'} />  Spring 
                <input type="checkbox" {...register('course')} value={'react'} />  React 
                <input type="checkbox" {...register('course')} value={'angular'} />  Angular  <br /><br />
                Batch : <select {...register('batch')}>
                    <option>Select Batch</option>
                    <option>B211</option>
                    <option>B212</option>
                    <option>B213</option>
                </select><br /><br />
                DOB : <input type="date" {...register('dob')}/><br/><br/>
                Pincode : <input type="text" placeholder="Enter Your Pincode" {...register('address.pincode')} /><br /><br />
                Area : <input type="text" placeholder="Enter Your Area" {...register('address.area')} /><br /><br />
                City : <input type="text" placeholder="Enter Your City" {...register('address.city')} /><br /><br />
                Image : <input type="text" placeholder="Enter your image Url" {...register('imageUrl')}></input><br/><br/>

                <button>UPDATE</button>
            </form>
    </>
  )
}

export default UpdateForm