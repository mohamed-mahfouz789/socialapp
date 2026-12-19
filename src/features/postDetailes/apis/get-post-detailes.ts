import axios from "axios";


export async function getpostDetailes(postid:string):Promise<any>
 {  
    const storedToken = localStorage.getItem('userToken');
    if(!storedToken){throw new Error('Please log in to view the posts.')}
    // Login APIs may return a raw token or one that already includes the scheme.
    const token = localStorage.getItem('userToken')
    const {data} = await axios.get(`https://route-posts.routemisr.com/posts/${postid}`,{
       headers:{
        Authorization:`Bearer ${token}`
       } 
    });
    return data;
}



