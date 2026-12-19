import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Label, TextInput, Select } from "flowbite-react";
import { useForm } from "react-hook-form";
import { IoPersonSharp } from "react-icons/io5";
import { registerschema, type registerDataType } from "./schema/Register.schema";
import { signUp } from "./apis/Register.api";
import { useState } from "react";
import { ImSpinner9 } from "react-icons/im";
import { toast } from "react-toastify";
 
export default function Register() {


const [isLoading,setloading]=useState(false)


  const { register, handleSubmit ,formState:{errors} } = 
  useForm<registerDataType>({
    resolver:zodResolver(registerschema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      dateOfBirth: '',
      gender: 'male'
    }
  })
 
 


  async function onSubmit(data:registerDataType) {
    setloading(true);
    try {
      const payload = await signUp(data);
      if(payload.success)
        toast.success('account created succsefully')
      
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
          <Label color='black' htmlFor="name"> name:</Label>
        </div>
        <TextInput theme={{
          field: {
            input: {
              colors: {
                gray: '!bg-slate-50 !text-gray-900'
              }
            }
          }
        }} id="name" {...register('name')} type="text" shadow  icon={IoPersonSharp }/>
   
       {errors.name &&  <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.name?.message}</span> 
        </div>}
   
   
      </div>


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


      <div>
        <div className=" block">
          <Label color='black' htmlFor="repeat-password">Repassword:</Label>
        </div>
        <TextInput theme={{
          field: {
            input: {
              colors: {
                gray: '!bg-slate-50 !text-gray-900'
              }
            }
          }
        }} id="repeat-password" type="password" shadow  {...register('rePassword')} />
          {errors.rePassword &&  <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.rePassword?.message}</span> 
        </div>}
      </div>


      <div>
        <div className=" block">
          <Label color='black' htmlFor="dateofBirth">Birthdate:</Label>
        </div>
        <TextInput theme={{
          field: {
            input: {
              colors: {
                gray: '!bg-slate-50 !text-gray-900'
              }
            }
          }
        }} id="dateofbirth" type="date" shadow  {...register('dateOfBirth')} />
          {errors.dateOfBirth &&  <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.dateOfBirth?.message}</span> 
        </div>}
      </div>



      <div>
        <div className=" block">
          <Label color='black' htmlFor="gender">gender:</Label>
        </div>
        <Select theme={{
          field: {
            select: {
              colors: {
                gray: '!bg-slate-50 !text-gray-900'
              }
            }
          }
        }} id="gender"  {...register('gender')} >
          <option value={'male'}>Male</option>
          <option value={'female'}>Female</option>
        </Select>
          {errors.gender &&  <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.gender?.message}</span> 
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
       {isLoading ? <ImSpinner9></ImSpinner9> : "Register"}
      </Button>
    </form>

  );
}



