import React, { useState } from "react";
import { addpost } from "./apis/create-post.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function CreatePost() {
  const [body, setBody] = useState<string>("");
  const [image, setimage] = useState<File | null>(null);
  const [imgprev, setimgprev] = useState("");
  const query = useQueryClient()




  const{mutate,isPending} = useMutation({mutationFn:addpost,
    onSuccess:()=>{
         query.invalidateQueries({queryKey:['Feed']})
        toast.success('post created succesfully')
        cancel()
    },
    onError:(err)=>{
        toast.error(err.message)
    }
   })
    



  function getbody(e: React.ChangeEvent<HTMLInputElement>) {
    setBody(e.target.value);
  }

  function getimage(e: React.ChangeEvent<HTMLInputElement>) {
    const imgfile = e.target.files?.[0];
    if (!imgfile) {
      return;
    }
    setimage(imgfile);
    const imgsrc = URL.createObjectURL(imgfile);
    setimgprev(imgsrc);
    e.target.value = "";
  }

  function closeimg() {
    setimgprev("");
    setimage(null)
  }

  function cancel() {
    closeimg();
    setBody("");
  }

  async function addpostfn() {
    const formdata = new FormData();
    formdata.append("body", body);
    if (image) formdata.append("image", image);
   mutate(formdata)
  }

  return (
    <div>
      <div>
        <div className="heading text-center font-bold text-2xl m-5 text-gray-800">
          New Post
        </div>
        <style
          dangerouslySetInnerHTML={{
            __html: "\n  body {background:white !important;}\n",
          }}
        />
        <div className="editor mx-auto rounded-xl flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-2xl">
          <input
            onChange={getbody}
            className="title bg-gray-100 border border-gray-300 p-2 mb-4 outline-none"
            spellCheck="false"
            placeholder="Title"
            type="text"
            value={body}
          />
        <div className="relative"> 
          {imgprev && (
            <>
              <img
                className="w-full  max-h-70 object-cover"
                src={imgprev}
                alt=""
              />
              <div onClick={closeimg} className="absolute top-5 left-5">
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
            </>
          )}
          </div> 

          {/* icons */}
          <div className="icons flex text-gray-500 m-2">
            <input
              onChange={getimage}
              type="file"
              className="hidden"
              id="file"
            />
            <label htmlFor="file">
              <svg
                className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7"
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
          </div>
          {/* buttons */}
          <div className="buttons flex">
            <div
              onClick={cancel}
              className="btn border border-gray-300 p-1 px-4 font-semibold cursor-pointer text-gray-500 ml-auto"
            >
              Cancel
            </div>
            <div
              onClick={addpostfn}
              className="btn border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500"
            >
              {isPending?'posting':'post'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
