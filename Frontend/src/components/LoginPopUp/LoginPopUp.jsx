import React,{useState} from 'react'
import './LoginPopUp.css'
import {assets} from '../../assets/assets';
import { useEffect } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { useContext } from 'react';
import axios from 'axios';

const LoginPopUp = ({setShowLogin}) => {
    const {url, setToken} =useContext(StoreContext)

    const [currState,setCurrState]=useState("Sign Up")
    const [data,setData] = useState({
        name:"",
        email:"",
        password:""
    })

    const onChangeHandeler = (event)=>{
        const name = event.target.name
        const value = event.target.value
        setData(data =>({...data,[name]:value})) 
    }

    // useEffect(() =>{
    //     console.log(data);
    // },[data])

    const onLogin =async (event)=>{
        event.preventDefault()
        let newUrl= url;
        if(currState==='Login'){
            newUrl+="/api/user/login"
        }
        else{
            newUrl+="/api/user/register"
        }

        const response = await axios.post(newUrl,data);
        if(response.data.success){
            setToken(response.data.token);
            localStorage.setItem("token",response.data.token);
            setShowLogin(false)
        }
        else{
            alert(response.data.message)
        }
    }

    //  onSubmit = event that runs when form is submitted.without onSubmit page reloads no function runs and without type  onSubmit not work.
    // onSubmit = event trigger 
    // type="submit" = activates that trigger
return (
    <div className='loginpopUp'>
        
        <form onSubmit={onLogin} className="login-popup-container"> 

            <div className="login-popup-title">
                <h2>{currState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
            </div>

            <div className="login-popup-inputs">
                {currState==="Login"?<></>:<input name='name' onChange={onChangeHandeler} value={data.name} type="text" placeholder="Your name" required />} 
                <input name='email' onChange={onChangeHandeler} value={data.email} type="email" placeholder="Your email" required />
                <input name='password' onChange={onChangeHandeler} value={data.password} type="password" placeholder="Password" required />
            </div>

            <button type="submit">{currState==="Sign Up"?"Create Account":"Login"}</button>

            <div className="login-popup-condition">
                <input type="checkbox" required />
                <p>By continuing,i agree to the use and privacy policy.</p>
            </div>

            {currState==="Login"
            ?<p>Create a new account?<span onClick={()=>setCurrState("Sign Up")}>Click here</span></p>
            :<p>Already have a account ,<span onClick={()=>setCurrState("Login")}>Login here</span></p>
            }
        </form>
    </div>
)
}

export default LoginPopUp

