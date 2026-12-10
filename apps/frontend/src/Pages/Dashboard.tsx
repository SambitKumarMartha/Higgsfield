import type React from "react"
import axios from "axios"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import  { useQuery,
  useMutation,
  useQueryClient
} from "@tanstack/react-query"
import { BACKEND_URL } from "@/config";
import { useState } from "react";

async function createavatar({ url, name }: { url: string; name: string }) {
 const token = localStorage.getItem("token");
  const res = await axios.post(
    `${BACKEND_URL}/api/v1/avatar`,
    {
      url,
      name,
    },
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return res.data;
}

async function fetchavatar() {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${BACKEND_URL}/api/v1/avatar`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export function Dashboard() {
 const [name, setName] = useState("");
 const [url, setUrl] = useState("");
 const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createavatar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["avatars"] })
    },
    onError:(Error)=> {
      alert(`Error while creating avatar ${Error.message}`)
    },
    
  });
  const query = useQuery({
    queryKey: ["avatars"],
    queryFn: fetchavatar
  
  });
  const handleSubmit =(e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate({ name, url });
  };
    return (
      <div className="bg-stone-500 flex flex-col items-center justify-center min-h-screen">
        <form onSubmit={handleSubmit} className=" flex flex-col gap-6">
          <Input
            className="text-gray-100"
            type="text"
            placeholder="Avatar Name"
            disabled={mutation.isPending}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
          <Input
            className="text-gray-100"
            type="url"
            placeholder="Image URL"
            disabled={mutation.isPending}
            onChange={(e) => {
              setUrl(e.target.value);
            }}
          />
          <Button
            type="submit"
            variant={"outline"}
            className="bg-zinc-500 text-gray-100 hover:cursor-pointer"
            disabled={mutation.isPending}
          >
            Create Avatar Image
          </Button>
        </form>
        <div className="mt-8 text-white">
          <b>Avatars</b>
          {query.isLoading && <p>Loading...</p>}
          {query.data?.avatar?.map((avatar) => (
            <div key={avatar.id}>{avatar.name || avatar.id}</div>
          ))}
        </div>
      </div>
    );
}