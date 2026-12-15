import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addComment,listComments } from '../api/fetchApi';
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { addCommentContext } from '../ContextApi';

function AddComment({id}) {

    const [show, setShow] = useState(false);
    const [comments,setComments]=useState([])
    const [commentData,setCommentData]=useState({
        comment:""
    })

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const {commentContextData,setCommentContextData}=useContext(addCommentContext)

     const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'application/json'
    }

    useEffect(()=>{
        listComments(id,header).then(res=>{
            console.log(res.data);
            setComments(res.data)
        })
    },[commentContextData])

    const formSubmit=()=>{
        const {comment}=commentData
        if(!comment){
            toast("Invalid input")
        }
        else{
            addComment(id,commentData,header).then((res)=>{
                console.log(res.data);
                toast("Comment added")
                setCommentContextData(res)
            })
        }
    }

    return (
        <>
            <i class="fa-regular fa-comment fa-xl" style={{cursor:'pointer'}} onClick={handleShow}></i>
            <span>{comments.length}</span>


            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    {
                       comments.length >0?
                        comments.map((comment)=>(
                            <>
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfBUMB9L0R1gBjVz2WRy0YF3qOup6T75dtOg&s" 
                                alt="" width={'30px'} height={'30px'} className='rounded'/>
                                {comment.user.username}
                                <h6>{comment.comment}</h6>
                            </>
                        )) 
                        : <h6>No comments</h6>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <input type="text" placeholder='Add Comment' className='form-control' onChange={(e)=>{setCommentData({comment:e.target.value})}}/>
                    <Button variant="primary" onClick={formSubmit}>
                        Send
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default AddComment