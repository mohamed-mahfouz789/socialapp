import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { delpost } from "../posts/apis/deletepost";
import Loading from "../../components/Loading-component/Loading";

export const UpdateItem = (props: any) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
    <path d="m13.5 6.5 4 4" />
  </svg>
);

export const DeleteItem = (props: any) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 7h16" />
    <path d="M9 7V4h6v3" />
    <path d="m6 7 1 13h10l1-13" />
    <path d="M10 11v5M14 11v5" />
  </svg>
);

export const OptionsItem = (props: any) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <circle cx="12" cy="5" r="1.75" />
    <circle cx="12" cy="12" r="1.75" />
    <circle cx="12" cy="19" r="1.75" />
  </svg>
);

export default function DropdownCom({id}:{id:string}) {
  
  const [isopen , setopen] = useState<boolean>(false);
  const q = useQueryClient()
  const {mutate , isPending  } = useMutation({mutationFn:delpost,
    onSuccess:()=>{
        q.invalidateQueries({queryKey:['Feed']}),
        q.invalidateQueries({queryKey:['postdeatailes',id]})
    }
  }) 
  
  function deletepostfn()
  {
    mutate(id)
  }

  if(isPending)
    return <Loading></Loading>
  return (
    <>
      <div className="bg-gray-100 flex items-center justify-center">
        <div className="relative inline-block text-left">
          <button
          onClick={()=>setopen(!isopen)}
            id="dropdown-button"
            className="inline-flex justify-center w-full px-4 py-2 text-sm font-medium text-gray-700  border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-blue-500"
          >
            <OptionsItem></OptionsItem>
          </button>
         {isopen && <div
            id="dropdown-menu"
            className="origin-top-right absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5"
          >
            <div
              className="py-2 p-2"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="dropdown-button"
            >
              <a
                onClick={deletepostfn}
                className="flex  rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer"
                role="menuitem"
              >
               <DeleteItem></DeleteItem>
                Delete
              </a>
              <a
                className="flex  rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer"
                role="menuitem"
              >
                <UpdateItem></UpdateItem>
                Update
              </a>
            </div>
          </div>}
        </div>
      </div>
    </>
  );
}

//  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
