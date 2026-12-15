import commonApi from "./commonApi";

export const userRegister=(data)=>{
    return commonApi("http://127.0.0.1:8000/user/","POST",data,"")
}

export const userLogin=(data)=>{
    return commonApi("http://127.0.0.1:8000/token","POST",data,"")
}

export const getAllBlogs=(header)=>{
    return commonApi("http://127.0.0.1:8000/post/","GET","",header)
}

export const blogDetail=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/post/${id}/`,"GET","",header)
}

export const blogLikesList=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/post/${id}/likes_list/`,"GET","",header)
}

export const addLike=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/post/${id}/add_likes/`,"POST","",header)
}

export const getUserData=(header)=>{
    return commonApi(`http://127.0.0.1:8000/get/data`,"GET","",header)
}

export const removeLike=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/post/${id}/remove_like/`,"DELETE","",header)
}

export const addComment=(id,data,header)=>{
    return commonApi(`http://127.0.0.1:8000/post/${id}/add_comment/`,"POST",data,header)
}

export const listComments=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/post/${id}/comments_list/`,"GET","",header)
}

export const listAllProfiles=(header)=>{
    return commonApi(`http://127.0.0.1:8000/profile/`,"GET","",header)
}

export const getProfile=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/profile/${id}/`,"GET","",header)
}

export const addFollower=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/profile/${id}/add_follower/`,"POST","",header)
}

export const removeFollower=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/profile/${id}/unfollow/`,"DELETE","",header)
}

export const writerBlogs=(header)=>{
    return commonApi(`http://127.0.0.1:8000/user/my_post/`,"GET","",header)
}

export const createBlog=(data,header)=>{
    return commonApi(`http://127.0.0.1:8000/post/`,"POST",data,header)
}

export const createNewProfile=(data,header)=>{
    return commonApi(`http://127.0.0.1:8000/profile/`,"POST",data,header)
}

export const getUserProfile=(header)=>{
    return commonApi(`http://127.0.0.1:8000/user/get_profile/`,"GET","",header)
}