import { useState } from "react";
import Register from "../auth/register/Register";
import Login from "../auth/login/Login";

export default function Home() {
    const[auth,setauth]=useState('login')

  return (
  <div className="container">
  <div className="flex flex-wrap max-w-6xl mx-auto min-h-screen justify-between items-center">
    
    {/* الجزء الأول (الشمال) */}
    <div className="md:w-2/3 w-full md:pr-8"> {/* ضفت padding بسيط عشان ميبقوش لازقين في بعض */}
      <h1 className="hidden text-5xl font-extrabold tracking-tight text-[#00298d] sm:text-6xl lg:block">
        Route Posts
      </h1>
      <p className="hidden text-5xl font-medium leading-snug text-slate-800 lg:block">
        Connect with friends and the world around you on Route Posts
      </p>
      <div className="border my-10 shadow bg-white rounded-2xl p-4 border-brdr-color">
        <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#00298d]">
          About Route Academy
        </p>
        <p className="mt-1 text-lg font-bold text-slate-900">
          Egypt `s Leading IT training Center Since 2012
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Route Academy is the premier IT training center in Egypt,
          established in 2012. We specialize in delivering high-quality
          trainig courses in programming, web devlopment, and application
          devlopment. we have identified the unique challenges people may
          face when learninig new technology and made efforts to provide
          stratigies to overcome them
        </p>
        <div className="grid grid-cols-3 gap-3 my-4">
          {[...Array(5)].map((_, index) => {
            return (
              <div key={index} className="rounded-xl border border-[#c9d5ff] px-3 py-2">
                <p className="text-base font-extrabold text-[#00298d]">
                  2012
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  founded
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>

    {/* الجزء التاني (اليمين) - دخلناه جوه الـ flex وصلحنا الكلاس */}
    <div className="md:w-1/3 w-full">
      <div className="border my-10 shadow bg-white rounded-2xl p-4 border-brdr-color">
        <div className="flex text-center items-center text-social-blue font-bold bg-[#f0f2f5] p-1 rounded">
          <div className="w-1/2 cursor-pointer">
            <span
              onClick={() => setauth('login')}
              style={auth == 'login' ? { backgroundColor: 'white' } : {}}
              className="block p-1 rounded-md"
            >
              Login
            </span>
          </div>
          <div className="w-1/2 cursor-pointer">
            <span
              onClick={() => setauth('register')}
              style={auth == 'register' ? { backgroundColor: 'white' } : {}}
              className="block p-1 rounded-md"
            >
              Register
            </span>
          </div>
        </div>
        {auth == 'login' ? <Login></Login> : <Register></Register>}
      </div>
    </div>

  </div> {/* قفلة الـ flex بقت هنا في الآخر */}
</div>

  )
}
//  <div className="min-h-screen container flex flex-wrap items-center">
//           <div className="md:w-2/3 w-full"></div>
//           <div className="md:w-1/3 w-full">
//                  <Register></Register>           
//           </div>
//         </div>