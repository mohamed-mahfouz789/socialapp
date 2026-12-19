import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useContext, useState } from "react";
import { ImSpinner9 } from "react-icons/im";
import { toast } from "react-toastify";
import { loginschema, type loginDataType } from "./scheme/Login.scheme";
import { signIn } from "./apis/Login.api";
import { useNavigate } from "react-router-dom";
import  { AuthContextt } from "../../../context/AuthContext";
 
export default function Login() {
 
  const navigate = useNavigate()
  const [isLoading,setloading]=useState(false)
 
  
  const context = useContext(AuthContextt);
  if(!context) {throw new Error()}

const {isLogin,setLogin,setuser}= context;

  const { register, handleSubmit ,formState:{errors} } = 
  useForm<loginDataType>({
    resolver:zodResolver(loginschema),
    defaultValues: {
      email: '',
      password: '',
    }
  })
 

  async function onSubmit(data:loginDataType) {
    setloading(true);
    try {
      const payload = await  signIn(data);
      if(payload.success)
      {  toast.success('logged in succsefully')
        localStorage.setItem('userToken',payload.data.token)
        localStorage.setItem('userData',JSON.stringify(payload.data.user))
        setLogin( payload.data.token);
        setuser(payload.data.user)
        navigate('/Feed');
        console.log(payload.data.user);
        
      } 
    } catch (error:any) {
      toast.error(error.response.data.message);
      
    }
    finally{
      setloading(false)
    }
  }

  

   



  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex max-w-md mx-auto flex-col gap-2 justify-center">

     
      <div>
        <div className=" block">
          <Label color='black' htmlFor="email"> email:</Label>
        </div>
        <TextInput theme={{
          field: {
            input: {
              colors: {
                gray: '!bg-slate-50 !text-gray-900'
              }
            }
          }
        }} id="email" type="email" {...register('email')} shadow />
      
        {errors.email &&  <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.email?.message}</span> 
        </div>}
      </div>


      <div>
        <div className=" block">
          <Label color='black' htmlFor="password"> password:</Label>
        </div>
        <TextInput theme={{
          field: {
            input: {
              colors: {
                gray: '!bg-slate-50 !text-gray-900'
              }
            }
          }
        }} id="password" type="password" shadow  {...register('password')} />
     
          {errors.password &&  <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.password?.message}</span> 
        </div>}
      </div>

     

      <Button
        type="submit"
        className="my-3"
        theme={{
          color: {
            default:
              "bg-gray-700 text-white hover:bg-gray-800 focus:ring-4 focus:ring-gray-300 dark:bg-gray-700 dark:hover:bg-gray-800 dark:focus:ring-gray-700",
          },
        }}
      >
       {isLoading ? <ImSpinner9></ImSpinner9> : "Login"}
      </Button>
    </form>

  );
}



