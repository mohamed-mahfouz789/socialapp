import axios from "axios";
import type { FeedRes } from "../../Feed/interface/feed.interface";



export async function getuserposts(userId:string):Promise<FeedRes>
 {  
    const storedToken = localStorage.getItem('userToken');
    if(!storedToken){throw new Error('Please log in to view the feed.')}
    // Login APIs may return a raw token or one that already includes the scheme.
    const token = localStorage.getItem('userToken');
    const {data} = await axios.get(` https://route-posts.routemisr.com/users/${userId}/posts `,{
       headers:{
        Authorization:`Bearer ${token}`
       } 
    });
    return data;
}
