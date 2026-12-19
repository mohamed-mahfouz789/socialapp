
import { timeAgo } from '../../utilities/time-ago'
import type { CommentInterface } from './interfaces/comment-item.api'

export default function CommentItem({comment}:{comment:CommentInterface}) {
  return (
    <div>
         <div className="flex justify-between items-start  my-3">
              <div className="flex items-center space-x-3">
                <img className="w-12 h-12 rounded-full object-cover flex-0" src={comment.commentCreator.photo} alt="User Avatar" />
                <div className="text-sm min-w-0">
                  <a href="#" className="font-semibold text-primary hover:underline hover:text-blue-700 dark:hover:text-blue-400">
                    {comment.commentCreator.name}
                  </a>
                  <p className="text-xs text-secondary truncate">
                    Lead Software Engineer | Cloud Architecture | DevOps
                  </p>
                  <p className="text-xs text-secondary flex items-center">
                    {timeAgo(comment.createdAt)}
                    <svg className="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8zm8-6.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM6 8a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V8zm5.472.088a1.144 1.144 0 0 0-1.944-.972 1.144 1.144 0 1 0 1.944.972zM4.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" /></svg>
                  </p>
                </div>
              </div>
              <button aria-label="More options" className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1.5 -mt-1 -mr-1.5">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
              </button>
            </div>
            {/* Post Content */}
            <div className="text-sm text-primary mb-3 wrap-break-words">
             <p>{comment.content}</p>
            </div>

             {comment.image&& <div className="mb-3 -mx-4 sm:mx-0 sm:rounded-lg overflow-hidden">
                 <img src={comment.image} alt='post media content' className='w-full object-cover h-75 opject-center'/>
                </div>}
    </div>
  )
}
