import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { getpostDetailes } from "./apis/get-post-detailes"
import Loading from "../../components/Loading-component/Loading"
import Feeditem from "../Feed/component/Feeditem"


export default function Postdetailes() {

    const {id} = useParams()
    const {data,isLoading} = useQuery({queryKey:['postdetailes',id],queryFn:()=>getpostDetailes(id!)})
    console.log(data);
    
    if(isLoading)
      return <Loading></Loading>
    
    const post = data?.data?.post;

    return (
    <div>
      <Feeditem postcard={post} ></Feeditem>
    </div>
  )
}
