"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { loginUser } from "../api/login";

const defaultValue = {
  email: "john@mail.com",
  password: "changeme",
};
export default function LoginPage() {
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState("")
  const router = useRouter()
  const {
    register,
    handleSubmit,  
  } = useForm({ defaultValues: defaultValue });

  
  const onSubmit = async (data: typeof defaultValue) => {
  setLoading(true)
  setError('')
  try {
    const response = await loginUser(data)
    localStorage.setItem('accessToken', response.access_token)
    router.push('/products')
  } catch (err: any) {
    setError(err.message || 'Login failed')
  } finally {
    setLoading(false)
  }
}
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-center items-center h-screen bg-white shadow-md rounded-lg p-4">
          <div className="border-e-indigo-200  shadow-[-0px_-4px_10px_rgba(0,0,0,0.2)] w-[300px] rounded-sm p-4">
            <div className="flex flex-col gap-1 p-2">
              <label>Enter Email</label>
              <input className="border-1" {...register("email")} />
            </div>

            <div className="flex flex-col gap-1 p-2">
              <label>Enter Password</label>
              <input className="border-1" {...register("password")} />
            </div>
            <div className="flex justify-end p-2">
              <button className="rounded-md p-1 outline-1" type="submit" disabled={loading} >
                Login
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
