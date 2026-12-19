import axios from "axios";



export async function  delpost(postId:string) :Promise<any>{
    const token = localStorage.getItem('userToken')
    const {data} = await axios.delete(`https://route-posts.routemisr.com/posts/${postId}`,
        {  headers:{
        Authorization:`Bearer ${token}`
       } }
    )
    return data
}