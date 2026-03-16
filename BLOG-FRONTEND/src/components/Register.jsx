import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import {useNavigate} from "react-router"
import {loadingClass,errorClass,inputClass, submitBtn, formTitle} from "../styles/common"

function Register() {

  const { register, handleSubmit, formState:{errors} } = useForm();
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState(null)
  const navigate=useNavigate()


  const onSubmit = async(newUser) => {
    setLoading(true);
    try{
      let {role,...userObj}=newUser
      if(role === "user"){
        //make API req to user-api
        let resObj=await axios.post("http://localhost:4000/user-api/users",userObj)
        console.log("res obj is",resObj)
        if(resObj.status === 201){
          //navigate to Login
          navigate("/Login")
        }
      }
      if(role === "author"){
        //make API req to author-api
        let resObj=await axios.post("http://localhost:4000/author-api/users",userObj)
        console.log("res obj is",resObj)
        if(resObj.status === 201){
          //navigate to Login
          navigate("/Login")
        }
      }
    }catch(err){
      console.log("err is",err)
      setError(err)
    }finally{
      setLoading(false)
    }
  };


  //loading
  if(loading === true){
    return <p className={loadingClass} />
  }


  return (
    <div className="flex justify-center mt-10">
      <form onSubmit={handleSubmit(onSubmit)} className="w-80 space-y-4">

        <h2 className={formTitle}>Create an Account</h2>
        {/* error message */}
        {error && <p className={errorClass}>{error}</p>}
        <div>
          <label>Register as</label><br/>
          <input type="radio" value="user" {...register("role", {required:true})}/> User 
          <input type="radio" value="author" {...register("role",{required:true})}/> Author
          {errors.role && <p className="text-red-500">Role required</p>}
        </div>

        
        <input type="text" placeholder="First name" {...register("firstName",{required:true})} className={inputClass}
        />
        {errors.firstName && <p className="text-red-500">First name required</p>}

      
        <input type="text" placeholder="Last name" {...register("lastName",{required:true})} className={inputClass}
        />

        <input type="email" placeholder="Email" {...register("email",{required:true})} className={inputClass}
        />

    
        <input type="password" placeholder="Password" {...register("password",{required:true,minLength:6})} className={inputClass} />

        <input type="text" placeholder="profile image url" {...register("profileImage")} className={inputClass}/>

        <button type="submit" className={submitBtn}> Register
        </button>

      </form>
    </div>
  )
}

export default Register;