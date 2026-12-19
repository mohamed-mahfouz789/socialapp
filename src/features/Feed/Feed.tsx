import { getFeed } from './apis/feed.api'
import type { Post } from './interface/feed.interface';
import Feeditem from './component/Feeditem';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import CreatePost from '../posts/CreatePost';
import Loading from '../../components/Loading-component/Loading';

export default function Feed() {
  
const token = localStorage.getItem('userToken');

const {data,isLoading,isError,error} = useQuery({queryKey:
  ['Feed'],queryFn:getFeed,
  refetchOnWindowFocus:false,
  refetchOnMount:false,
  refetchInterval:10000,
  enabled:!!token
})

if(isLoading)
  return <Loading></Loading>

if(isError)
   toast.error(error.message);
   

  return (
    <div className='md:w-[70%] mx-auto'>
      <CreatePost></CreatePost>
    {data?.data?.posts?.map((post:Post)=><Feeditem postcard={post} key={post._id}>
    </Feeditem>)}
    </div>
  )
}
