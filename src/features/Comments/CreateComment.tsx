import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useRef, useState, type ChangeEvent } from "react";
import { addcomment } from "./apis/add-comment.api";
import { file } from "zod";

export default function CreateComment({postId}:{postId:string}) {

    const content = useRef<HTMLTextAreaElement>(null);
    const [img, setimg] = useState<File | null>(null)
    const [impprev,setimgprev] = useState("")
   
    const query = useQueryClient();
   /////////mutationnnnnnn
   const{mutate,data,isPending} = useMutation({mutationFn:addcomment,
    onSuccess:()=>{ 
        query.invalidateQueries({queryKey:['Feed']})
        query.invalidateQueries({queryKey:['comments',postId]})
        cancel()
    }
       
   })
   
   
   function getimg(e:ChangeEvent<HTMLInputElement>) {
        const file =e.target.files?.[0];
        if(!file) return;
        setimg(file);

        const Url = URL.createObjectURL(file);
        setimgprev(Url)
        e.target.value = "";
    }


   
   
    function getData(e:React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log(content.current?.value);
        console.log(img);
        const formdata = new FormData()
        formdata.append('content',content.current?.value!)
        if(img)
          {  formdata.append('img',img) }
        
        mutate({postId,formdata})      
    }

   
   
   
    function closeimg() {
        setimgprev("");
        setimg(null)
    }

   
   
   
    function cancel() {
    closeimg();
    if(content.current)
        content.current!.value = ''
  }

   
  
  return (

        <div className="flex mx-auto items-center justify-center shadow-lg   mb-4 max-w-lg">
            <form className="w-full max-w-xl bg-white rounded-lg px-4 py-2" onSubmit={getData}>
                <div className="flex flex-wrap -mx-3 mb-6">
                    <p className=" font-bold px-4 pt-3 pb-1 text-gray-800 text-xs">
                        Add a new comment
                    </p>
                    <div className="w-full md:w-full px-1 mb-2 mt-2">
                        <textarea
                            ref={content}
                            className="bg-gray-100 rounded border border-gray-400 leading-normal resize-none w-full h-16 py-1 px-2 font-medium placeholder-gray-700 focus:outline-none text-dark"
                            name="body"
                            placeholder="Type Your Comment"
                            required
                            defaultValue={""}
                            
                        />
                    </div>
                  
                    <div className="relative">
                        {impprev && (
                            <div className="px-4">
                                <img
                                    className="w-full  max-h-70 object-cover"
                                    src={impprev}
                                    alt=""
                                />
                                <div onClick={closeimg} className="  absolute top-5 left-5">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={24}
                                        height={24}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M18 6 6 18" />
                                        <path d="m6 6 12 12" />
                                    </svg>
                                </div>
                            </div>
                        )}
                    </div>


                    <input
                        onChange={getimg}
                        type="file"
                        className="hidden"
                        id={`file-${postId}`}
                    />
                    <label htmlFor={`file-${postId}`}>
                        <svg
                            className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7 text-gray-900"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                            />
                        </svg>
                    </label>

 

                    <div className="w-full md:w-full flex items-start  px-3">
                        <div className="flex items-start w-1/2 text-gray-700 px-2 mr-auto">
                            <p className="text-xs md:text-sm pt-px"></p>
                        </div>
                        <div className="-mr-1">
                            <input
                                type="submit"
                                className="bg-white text-gray-700 font-medium py-1 px-4 border border-gray-400 rounded-lg tracking-wide mr-1 hover:bg-gray-100"
                                defaultValue={isPending?' posting comment... ':' post comment '}
                            />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
