import { useEffect, useState } from "react";
import { blogDetail } from "../api/fetchApi"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useParams } from "react-router-dom";

function WriterBlogDetail() {

    const [blog,setBlog]=useState({

    })
    const {id}=useParams()
    const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    'Content-type': 'application/json'
  }

    useEffect(()=>{
        blogDetail(id,header).then((res)=>{
            console.log(res.data);
            setBlog(res.data)
        })
    },[])

    return (
        <div className="d-flex justify-content-center mt-5">
            <div className="w-75 p-3 border shadow">
                <Card style={{ width: '100%' }}>
                    <Card.Img variant="top" src={blog.image} height={'300px'}/>
                    <Card.Body>
                        <Card.Title>{blog.title}</Card.Title>
                        <Card.Text>
                            {blog.description}
                        </Card.Text>
                        {/* likes count */}
                         <i class="fa-regular fa-heart fa-xl" style={{ color: "#fc030f"}}></i>
                         <span>{blog.likes_count}</span>  &nbsp;&nbsp;
                         {/* comments count */}
                         <i class="fa-regular fa-comment fa-xl"></i>
                         <span>{blog.comments_count}</span>
                         &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                         {/* edit */}
                         <i class="fa-regular fa-pen-to-square fa-xl"></i>
                         &nbsp;&nbsp;
                         {/* delete */}
                         <i class="fa-regular fa-trash-can fa-xl" style={{color: "#f60404"}}></i>
                    </Card.Body>
                </Card>
            </div>
        </div>
    )
}

export default WriterBlogDetail