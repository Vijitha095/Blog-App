import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { userRegister } from '../api/fetchApi';
import { useState } from 'react';
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom';

function Register() {

    const [user,setUser]=useState({
        username:"",email:"",password:""
    })

    console.log(user);

    const navigate=useNavigate()

    const formSubmit=()=>{
        const {username,email,password}=user
        if(!username || !email || !password){
            toast("Invalid input")
        }
        else{
            userRegister(user).then((res)=>{
                console.log(res.data);
                toast("User Added")
                navigate('/')
            })
        }
    }
    

    return (
        <div className='d-flex justify-content-center w-100 mt-5'>
            <div className='w-50 p-3 border shadow'>
                <FloatingLabel controlId="username" label="Username" className="mt-2">
                    <Form.Control type="text" placeholder="username" onChange={(e)=>{setUser({...user,username:e.target.value})}}/>
                </FloatingLabel>
                <FloatingLabel controlId="email" label="Email" className="mt-2">
                    <Form.Control type="email" placeholder="email" onChange={(e)=>{setUser({...user,email:e.target.value})}}/>
                </FloatingLabel>
                <FloatingLabel controlId="Password" label="Password" className="mt-2">
                    <Form.Control type="password" placeholder="Password" onChange={(e)=>{setUser({...user,password:e.target.value})}}/>
                </FloatingLabel>

                <div className='d-flex justify-content-around'>
                    <button className='btn btn-success mt-2' onClick={formSubmit}>Save</button>
                </div>
            </div>
        </div>
    )
}

export default Register