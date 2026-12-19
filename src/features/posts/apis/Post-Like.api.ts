import axios from "axios";
import type { likeRes } from "../Interfaces/like.interface";




export async function Likeposts(userId:string):Promise<likeRes>
 {  
    const storedToken = localStorage.getItem('userToken');
    if(!storedToken){throw new Error('Please log in to view the feed.')}
    // Login APIs may return a raw token or one that already includes the scheme.
    const token = localStorage.getItem('userToken');
    const {data} = await axios.put(` https://route-posts.routemisr.com/posts/${userId}/like `,null,{
       headers:{
        Authorization:`Bearer ${token}`
       } 
    });
    return data;
}
