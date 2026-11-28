import type React from "react"
import axios from "axios"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import  { useQuery,
  useMutation,
  useQueryClient
} from "@tanstack/react-query"
import { BACKEND_URL } from "@/config";

const token = localStorage.getItem("token");//token acsessed 

async function createavatar({ url, name }: { url: string; name: string }) {
 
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
  const res = await axios.get(`${BACKEND_URL}/api/v1/avatars`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export function Dashboard() {
 
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: createavatar,
  onSuccess: () => {
    queryClient.invalidateQueries({queryKey:["avatars"]})
  }
    
})
  const query = useQuery({
  queryKey:["avatars"],
  queryFn: fetchavatar
  
  })
    const HandleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      
    }
    return (
      <div className="bg-stone-500 flex flex-col items-center justify-center min-h-screen">
        <form onSubmit={HandleSubmit} className=" flex flex-col gap-6">
          <Input
            className="text-gray-100"
            type="text"
            placeholder="Avatar Name"
          />
          <Input className="text-gray-100" type="url" placeholder="Image URL" />
          <Button
            type="submit"
            variant={"outline"}
            className="bg-zinc-500 text-gray-100 hover:cursor-pointer"
          >
            Create Avatar Image
          </Button>
        </form>
      </div>
    );
}