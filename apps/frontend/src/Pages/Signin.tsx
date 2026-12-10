import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { BACKEND_URL } from "@/config";
import { useNavigate } from "react-router";
async function signin({username,password}:{username:string,password:string}) {
  const response = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
      username,password
  });
  return response.data
}
export function Signin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const mutation =  useMutation({
    mutationFn: signin,
    onSuccess: (data) => {
      localStorage.setItem('token', data.token)
      navigate("/dashboard")
    },
    onError: (Error) => {
      alert(`Error while signing in..--${Error.message}` )
    }
  });
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      mutation.mutate({ username ,password });
    };
    return (
      <div className="flex h-screen">
        <div className="flex-1 flex flex-col text-white bg-stone-800 items-center justify-center">
          <h6 className="text-3xl font-bold">Log in ot Higgsfield Earn</h6>
          <h1 className="pb-10 pt-3">Sign in and continue creating</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              type="text"
              placeholder="username"
              disabled={mutation.isPending}
              onChange={(e) => {
                setUsername(e.target.value);
              }}
            />
            <Input
              type="password"
              placeholder="Password"
              disabled={mutation.isPending}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
            <Button
              type="submit"
              variant={"outline"}
              className="hover:cursor-pointer"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Signing In..." : "signin"}
            </Button>
          </form>
        </div>
        <div className="flex-1 flex text-white items-center justify-center "></div>
      </div>
    );
}