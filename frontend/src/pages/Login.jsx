import React from 'react';
import { useState } from 'react';
import axios from 'axios';

    const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("http://localhost:5000/api/auth/login",formData);
            localStorage.setItem("token",res.data.token);
            localStorage.setItem("user",JSON.stringify(res.data.user));
            alert(res.data.message);
            window.location.href="/home";
        }catch(error) {
  console.log(error);
  console.log(error.response.data);
  alert(error.response.data.message);

}
    }

    return (
        <div>
                <h1>Login</h1>
                 <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange}/>
        <br /><br />
        <input type="password" name="password" placeholder="Password" onChange={handleChange}/>
        <br/><br />
        <button type="submit">
          Login
        </button>
      </form>

        </div>
        );
    };

export default Login;  