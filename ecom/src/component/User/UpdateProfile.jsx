import React, { useEffect, useState } from 'react'
import FormValidator from '../../Validators/FormValidator'


export default function UpdateProfile({setOption}) {
    let [data,setData]=useState({
        name:"",
        username:"",
        email:"",
        phone:""
    })

    
    let [errorMessage,setErrorMessage]=useState({
        name:"",
        username:"",
        email:"",
        phone:""
    })

    let [show,setShow]=useState(false)

    function getInputData(e){
        let {name ,value}=e.target
        setData({...data,[name]:value})
        setErrorMessage({...errorMessage,[name]:FormValidator(e)} )
    }

   async function postData(e){
        e.preventDefault()
        let error = Object.values(errorMessage).find(x=>x!=="")
        if(error)
            setShow(true)
        else{
            let response= await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem("userid")}`,{
                method:'PUT',
                headers:{
                    "content-type":"application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
                },
                body:JSON.stringify({
                    name: data.name,
                    username: data.username,
                    email: data.email,
                    phone: data.phone
                })
            })
            if(response.status === 401 || response.status === 403){
                localStorage.clear()
                window.location.href = "/login"
                return
            }
            response=await response.json()
            if(response && response.result === 1)
                setOption("Profile")
            else if(response && response.msg){
                setShow(true)
                setErrorMessage({
                    ...errorMessage,
                    username: response.msg.toLowerCase().includes("username") ? response.msg : "",
                    email: response.msg.toLowerCase().includes("email") ? response.msg : "",
                })
            }
            else
                alert("Something Went Wrong!!!")
        }
    }

    useEffect(()=>{
        (async()=>{
            let response=await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem('userid')}`,{
            headers:{
                "content-type":"application/json",
                "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
            }
            })
            response =await response.json()
            setData({...data, ...response})
        })()
    },[])
  return (
    <form onSubmit={postData}>
                    <div className="row">
                        <div className="col-lg-6 mb-3">
                        <label>Name</label>
                        <input type='text' name='name' value={data.name} onChange={getInputData} placeholder='Full Name' className={`form-control ${show && errorMessage.name?"border-danger":"border-primary"}`} />
                        {show && errorMessage.name?<p className='text-danger'>{errorMessage.name}</p>:null}
                        </div>

                        <div className="col-lg-6 mb-3">
                        <label>Phone</label>
                        <input type='text' name='phone' value={data.phone} onChange={getInputData} placeholder='Phone Number' className={`form-control ${show && errorMessage.phone?"border-danger":"border-primary"}`} />
                        {show && errorMessage.phone?<p className='text-danger'>{errorMessage.phone}</p>:null}
                        </div>

                        <div className="col-lg-6 mb-3">
                        <label>User Name</label>
                        <input type='text' name='username'  value={data.username} onChange={getInputData} placeholder='User Name' className={`form-control ${show && errorMessage.username?"border-danger":"border-primary"}`} />
                        {show && errorMessage.username?<p className='text-danger'>{errorMessage.username}</p>:null}
                        </div>

                        <div className="col-lg-6 mb-3">
                        <label>Email</label>
                        <input type='email' name='email'  value={data.email} onChange={getInputData} placeholder='Email Address' className={`form-control ${show && errorMessage.email?"border-danger":"border-primary"}`} />
                        {show && errorMessage.email?<p className='text-danger'>{errorMessage.email}</p>:null}
                        </div>
                        <div className="col-12 mb-3">
                            <button type='submit' className='btn btn-primary w-100' >Update</button>
                        </div>
                    </div>
                    
                </form>
  )
}
