import axios from "axios";
import type { CommentResponse } from "../interfaces/comment-response.api";


export async function  getcomments(postId:string) :Promise<CommentResponse>{
    const token = localStorage.getItem('userToken')
    const {data} = await axios.get(`https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,
        {  headers:{
        Authorization:`Bearer ${token}`
       } }
    )
    return data
}