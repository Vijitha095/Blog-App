import { createContext } from "react"
import { useState } from "react"

export const addLikeContext=createContext()
export const addCommentContext=createContext()
export const followContext=createContext()
export const addBlogContext=createContext()

function ContextApi({children}) {

    const [likeContextData,setLikeContextData]=useState("")
    const [dislikeContextData,setDislikeContextData]=useState("")
    const [commentContextData,setCommentContextData]=useState("")
    const [followContextData,setFollowContextData]=useState("")
    const [unfollowContextData,setUnfollowContextData]=useState("")
    const [addBlogContextData,setAddBlogContextData]=useState("")

  return (
    <div>
        <addLikeContext.Provider value={{likeContextData,setLikeContextData,dislikeContextData,setDislikeContextData}}>
        <addCommentContext.Provider value={{commentContextData,setCommentContextData}}>
        <followContext.Provider value={{followContextData,setFollowContextData,unfollowContextData,setUnfollowContextData}}>
        <addBlogContext.Provider value={{addBlogContextData,setAddBlogContextData}}>
            {children}
        </addBlogContext.Provider>
        </followContext.Provider>
        </addCommentContext.Provider>
        </addLikeContext.Provider>
    </div>
  )
}

export default ContextApi