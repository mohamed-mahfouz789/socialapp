import axios from "axios";
import type { FeedRes } from "../interface/feed.interface";

export async function getFeed():Promise<FeedRes>
 {  
    const storedToken = localStorage.getItem('userToken');
    if(!storedToken){throw new Error('Please log in to view the feed.')}
    // Login APIs may return a raw token or one that already includes the scheme.
    const token = localStorage.getItem('userToken');
    const {data} = await axios.get('https://route-posts.routemisr.com/posts',{
       headers:{
        Authorization:`Bearer ${token}`
       } 
    });
    return data;
}
