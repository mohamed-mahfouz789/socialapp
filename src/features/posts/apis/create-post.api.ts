import axios from "axios";


export async function  addpost(formdata:FormData) {
    const token = localStorage.getItem('userToken')
    const {data} = await axios.post(`https://route-posts.routemisr.com/posts`,formdata,
        {  headers:{
        Authorization:`Bearer ${token}`
       } }
    )
    return data
}