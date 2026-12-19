import axios from "axios";


export async function  addcomment({postId,formdata}:{postId:string,formdata:FormData}) {
    const token = localStorage.getItem('userToken')
    const {data} = await axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments`,formdata,
        {  headers:{
        Authorization:`Bearer ${token}`
       } }
    )
    return data
}