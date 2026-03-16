// import { useForm } from "react-hook-form";
// import { formTitle, inputClass, labelClass, submitBtn } from "../styles/common";
// import { useAuth } from "../store/authStore";
// import { useNavigate } from "react-router";
// import { useEffect } from "react";
// import UserDashboard from "./UserDashboard"
// import AuthorDashboard from "./AuthorDashboard";

// function Login() {

//   const {register,handleSubmit,formState:{errors}}=useForm()
//   const login=useAuth((state)=>state.login)
//   const isAuthenticated=useAuth((state)=>state.isAuthenticated)
//   const currentUser=useAuth((state)=>state.currentUser)
//   const navigate=useNavigate()

//   const onSubmit=async(userCredObj)=>{
//     await login(userCredObj)
//   }


//   useEffect(() => {
//     if(isAuthenticated){
//       if(currentUser.role === "USER"){
//         navigate("/userdashboard")
//       }
//       if(currentUser.role === "AUTHOR"){
//         navigate("/authordashboard")
//       }
//     }
//   }, [isAuthenticated, currentUser])


//   //loading
//   if(loading === true){
//     return <p className={loadingClass} />
//   }

//   return(
//     <div className="flex justify-center mt-10">
//       <form onSubmit={handleSubmit(onSubmit)} className="w-80 space-y-4">

//         <h2 className={formTitle}>Sign in</h2>

//         <div>
//           <label className={labelClass}>Sign in as</label>
//           {/* error message */}
//           {error && <p className={errorClass}>{error}</p>}
//           <input type="radio" value="user" {...register("role",{required:true})}/>User
//           <input type="radio" value="author" {...register("role",{required:true})}/>Author
//           <input type="radio" value="admin" {...register("role",{required:true})}/>Admin
//         </div>

//         <input type="email" placeholder="Email" {...register("email",{required:true})} className={inputClass} />

//         <input type="password" placeholder="Password" {...register("password",{required:true})} className={inputClass} />

//         <button className={submitBtn}> Sign in </button>

//       </form>
//     </div>
//   )
// }

// export default Login










import { useForm } from "react-hook-form";
import { useAuth } from "../store/authStore";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import {toast} from"react-hot-toast";

function Login() {

  const {register,handleSubmit,formState:{errors}}=useForm()
  const login = useAuth(state => state.login)
  const isAuthenticated = useAuth((state)=> state.isAuthenticated)
  const currentUser = useAuth((state)=>state.currentUser)
  const error = useAuth((state)=>state.error)
  const navigate = useNavigate()

  //console.log(("isAuthenticated: ",isAuthenticated))
  const onUserLogin = async(userCredObj) => {
    await login(userCredObj)
  }
  useEffect(()=>{
    if (isAuthenticated){
      if(currentUser.role === "USER"){
        toast.success("logged successfully")
        navigate("/userdashboard")
      }
    if(currentUser.role === "AUTHOR"){
      navigate("/authordashboard")
    }
  }},[isAuthenticated,currentUser])

  const onSubmit=(data)=>{
    console.log(data)
  }

  return(
    <div className="flex justify-center mt-10">
      <form onSubmit={handleSubmit(onUserLogin)} className="w-80 space-y-4">
        {error && (
  <p className="text-red-500 text-center mb-3">
    {error}
  </p>
)}
        <h2 className="text-xl text-center">Login</h2>

        <input type="email" placeholder="Email" {...register("email",{required:true})} className="border w-full p-2" />

        <input type="password" placeholder="Password" {...register("password",{required:true})} className="border w-full p-2" />

        <button className="bg-blue-500 text-white w-full p-2"> Login </button>

      </form>
    </div>
  )
}

export default Login