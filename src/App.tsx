
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './features/Home/Home'
import Layout from './components/layout/Layout'
import Profile from './features/Profile/Profile'
import { ToastContainer } from 'react-toastify';
import Feed from './features/Feed/Feed';
import CounterContextProvider from './context/CounterContext';
import Notifications from './notification/Notifications';
import ProtectedRoutes from './components/ui/ProtectedRoutes';
import MainRouting from './components/ui/MainRouting';
import Postdetailes from './features/postDetailes/Postdetailes';
import Mypsts from './features/posts/Mypsts';

  export default function App() {
 const routes = createBrowserRouter([
    {path:'/',element:<MainRouting><Home></Home></MainRouting>},
    {element:<Layout/>,
      children:[
      {path:'/profile/:id',element:<ProtectedRoutes><Profile></Profile></ProtectedRoutes>},
      {path:'/Feed',element:<ProtectedRoutes><Feed></Feed></ProtectedRoutes>},
      {path:'/notifications',element:<ProtectedRoutes><Notifications></Notifications></ProtectedRoutes>},
      {path:'/postdeatailes/:id',element:<ProtectedRoutes><Postdetailes/></ProtectedRoutes>},
      {path:'//myposts',element:<ProtectedRoutes><Mypsts/></ProtectedRoutes>}
    ]},
  ])

  return (
    <>
    <ToastContainer autoClose={1500}></ToastContainer>
     <CounterContextProvider>
       <RouterProvider router={routes}></RouterProvider>
     </CounterContextProvider>
    </>
  )
}
