import ReaderNav from "./ReaderNav"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useParams } from "react-router-dom";
import { blogDetail } from "../api/fetchApi";
import { useEffect, useState } from "react";
import { blogLikesList, getUserData,addLike,removeLike } from "../api/fetchApi";
import {toast} from 'react-toastify'
import { useContext } from "react";
import { addLikeContext } from "../ContextApi";
import AddComment from "./AddComment";

function ReaderBlogDetail() {

    const [blog, setBlog] = useState({
        title: "", description: "", user: {}
    })
    const [users, setUsers] = useState([])

    const [user, setUser] = useState({})

    const { id } = useParams()

    const {likeContextData,setLikeContextData,dislikeContextData,setDislikeContextData}=useContext(addLikeContext)

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'application/json'
    }

    useEffect(() => {
        blogDetail(id, header).then((res) => {
            console.log(res.data);
            setBlog(res.data)
        })

        blogLikesList(id, header).then((res) => {
            console.log(res.data);
            setUsers(res.data)
        })

        getUserData(header).then((res) => {
            console.log(res.data);
            setUser(res.data)
        })

    }, [likeContextData,dislikeContextData])

    const result = users?.filter((res) => (res.id == user.id)).length > 0
    console.log(result);


    const likeBlog=()=>{
        addLike(id,header).then((res)=>{
            console.log(res.data);
            toast("Liked")
            setLikeContextData(res)
        })
    }

    const dislikeBlog=()=>{
        removeLike(id,header).then((res)=>{
            console.log(res.data);
            toast("removed")
            setDislikeContextData(res)
        })
    }


    return (
        <div>
            <ReaderNav />
            <div className="d-flex justify-content-center mt-5">
                <div className="w-75 p-3 border shadow">
                    <Card style={{ width: '100%' }}>
                        <Card.Img variant="top" src={blog.image} height={'300px'} />
                        <Card.Body>
                            <Card.Title>{blog.title}</Card.Title>
                            <Card.Text>
                                {blog.description}
                                <h6>Writer : {blog.user.username}</h6>
                            </Card.Text>
                            {/* like */}

                            {
                                result ?

                                    <span>
                                        <i onClick={dislikeBlog} class="fa-solid fa-heart fa-xl" style={{ color: "#fa0000",cursor:'pointer' }}></i>
                                        <span>{blog.likes_count}</span>
                                    </span>
                                    :
                                    <span>
                                        <i onClick={likeBlog} class="fa-regular fa-heart fa-xl" style={{ color: "#fc030f",cursor:'pointer' }}></i>
                                        <span>{blog.likes_count}</span>
                                    </span>

                            }

                            &nbsp;&nbsp;&nbsp;&nbsp;
                            {/* comment */}
                            <AddComment id={id}/>

                        </Card.Body>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default ReaderBlogDetail