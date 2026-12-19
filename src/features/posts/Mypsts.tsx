import { useQuery } from "@tanstack/react-query"
import { getuserposts } from "./apis/get-posts.api"
import { Decodefn } from "../../utilities/decode-fn"
import Feeditem from "../Feed/component/Feeditem"
import type { Post } from "../Feed/interface/feed.interface"


export default function Mypsts() {
  
  const {data} = useQuery({queryKey:['myposts',Decodefn()],queryFn:()=>getuserposts(Decodefn())})
   
  
  return (
    <div>
        {data?.data?.posts?.map((post:Post)=><Feeditem postcard={post} key={post._id}></Feeditem>)}
    </div>
  )
}
