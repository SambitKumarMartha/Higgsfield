import { useState } from "react";
import axios from "axios"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { BACKEND_URL } from "@/config";
import { useNavigate } from "react-router";
async function signup({username,password,}: {username: string; password: string;}) {
  const response = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
    username, password
  });
  return response.data
}

export function Signup() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate();
    const mutation = useMutation({
    mutationFn: signup,
    onSuccess: (data) => {
       localStorage.setItem("token",data.token);//token saved to access on every page
       navigate("/dashboard");
      },
      onError: (Error) => {  
      alert(Error.message)
    }
    })
  const handelSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate({username,password})
  }
  return (
    <div className="flex h-screen">
      <div className="flex-1 bg-black"></div>
      <div className=" bg-white flex-1 flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold pb-2">Create an Account</h1>
        <p>Singnup and Generate for Free</p>

        <form onSubmit={handelSubmit} className="flex flex-col pt-10 gap-4">
          <Input
            type="text"
            placeholder="Username"
            onChange={(e) => {
              setUsername(e.target.value);
            }}
          />
          <Input
            type="password"
            placeholder="Password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          <Button
            type='submit'
            variant={"outline"}
            className="hover:cursor-pointer"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Signing Up ..." : "SignUp"}
          </Button>
        </form>
      </div>
    </div>
  );
}