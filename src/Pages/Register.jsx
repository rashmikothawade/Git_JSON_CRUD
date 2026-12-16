import { FormState, useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom";
import './pages.css'
import axios from "axios";

function Register() {
    let { register, handleSubmit, reset, formState: { errors } } = useForm();

    let navigate = useNavigate();

    function onRegister(data) {
        alert("Register Successfull...!!!!");
        axios.post('http://localhost:3000/students',data)
        navigate("/login")
        // console.log(data);
        reset();

    }
    return (
        <>
            <h1>Register Form</h1><br /><br />
            <form onSubmit={handleSubmit(onRegister)}>
                Name : <input type="text" placeholder="Enter Your Name" {...register('name', { required: "Name is Required" })} />
                {errors.name && <span className="error-popup">{errors.name.message}</span>}<br /><br />
                Email : <input type="text" placeholder="Enter Your Email" {...register('email')} /><br /><br />
                Password : <input type="password" placeholder="Enter Your Password" {...register('password')} /><br /><br />
                Contact : <input type="text" placeholder="Enter Your Contact" {...register('contact', { required: "Contact is Required", pattern: /[0-9]{3}[0-9]{3}[0-9]{4}/ })} />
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

                <button>REGISTER</button>
            </form>
        </>
    )
}

export default Register