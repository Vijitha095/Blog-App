import { Link } from "react-router-dom"
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { useState } from "react";
import { userLogin } from "../api/fetchApi";
import {toast} from 'react-toastify'
import { useNavigate } from "react-router-dom";

function Login() {

    const [user,setUser]=useState({
        username:"",password:""
    })

    console.log(user);

    const navigate=useNavigate()

    const formSubmit=()=>{
        const {username,password}=user
        if(!username || !password){
            toast("Invalid input")
        }
        else{
            userLogin(user).then((res)=>{
                console.log(res.data);
                sessionStorage.setItem("token",res.data.token)
                toast("Login successful")
                navigate("home")
            })
        }
    }
    

  return (
    <div className='d-flex justify-content-center w-100 mt-5'>
            <div className='w-50 p-3 border shadow'>
                <FloatingLabel controlId="username" label="Username" className="mt-2">
                    <Form.Control type="text" placeholder="username" onChange={(e)=>{setUser({...user,username:e.target.value})}}/>
                </FloatingLabel>
                <FloatingLabel controlId="Password" label="Password" className="mt-2">
                    <Form.Control type="password" placeholder="Password"  onChange={(e)=>{setUser({...user,password:e.target.value})}}/>
                </FloatingLabel>

                <div className='d-flex justify-content-around'>
                    <button className='btn btn-success mt-2' onClick={formSubmit}>Login</button>
                    <Link to={'reg'} className="btn btn-info mt-2">New User? SignUp</Link>
                </div>
            </div>
        </div>
  )
}

export default Login