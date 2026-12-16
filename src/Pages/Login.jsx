import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom";

function Login() {
    let { register, handleSubmit, reset } = useForm();

    let naviagte=useNavigate();
    function onLogin(data) {
        if(data.username==="admin" && data.password==="admin1234"){
            alert("Login Success...!!!!");
            // <Link to={'admindashboar'}></Link>
            //  console.log(data);
            naviagte('/admindashboard');
        }
        
        reset();

    }
    return (
        <>
            <h1>Login Form</h1><br /><br />
            <form onSubmit={handleSubmit(onLogin)}>
                Username : <input type="text" {...register('username')} /><br /><br />
                Password : <input type="password" {...register('password')} /><br /><br />

                <button>LOGIN</button>
            </form>
        </>
    )
}

export default Login