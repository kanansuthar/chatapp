import React from 'react';
import { useState } from 'react';
import axios from 'axios';

    const Register=() => {
        const [formData,setFormData]=useState({
            name:"",
            email:"",
            password:""
        });
        const [pin,setPin]=useState("");

        const handleChange=(e)=>{
            setFormData({
                ...formData,
                [e.target.name]:e.target.value
            });
        }

        const handleSubmit=async(e)=>{
            e.preventDefault();
            try{
                const res=await axios.post("http://localhost:5000/api/auth/register",formData);
                alert(res.data.message);
            }catch(err){
                console.log(err);
                alert("Registration failed");
            }
        }

        return(
            <div>
                <h1>Register</h1>
                <form onSubmit={handleSubmit}>
                    <input type='text' name='name' placeholder='Name' onChange={handleChange}/>
                    <br></br>
                    <input type='text' name='email' placeholder='Email' onChange={handleChange}/>
                    <br></br>
                    <input type='password' name='password' placeholder='Password' onChange={handleChange}/>
                    <br></br>
                    <input type="password" placeholder="Enter 4 digit PIN" value={pin} onChange={(e)=>
    setPin(e.target.value)
  }
/>
                    <button type='submit'>Register</button>
                </form>
            </div>
        )
    }


export default Register;