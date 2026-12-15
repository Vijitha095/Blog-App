import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import {toast} from 'react-toastify'
import { createBlog } from '../api/fetchApi';
import { useContext } from 'react';
import { addBlogContext } from '../ContextApi';

function CreateBlog() {
    const [show, setShow] = useState(false);

    const [blog,setBlog]=useState({
        title:"",description:"",image:""
    })

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const {setAddBlogContextData}=useContext(addBlogContext)

     const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    'Content-type': 'multipart/form-data'
  }

    const formSubmit=()=>{
        const {title,description,image}=blog
        if(!title || !description || !image){
            toast("Invalid input")
        }
        else{
            const formData=new FormData
            formData.append("title",blog.title)
            formData.append("description",blog.description)
            formData.append("image",blog.image)
            createBlog(formData,header).then((res)=>{
                console.log(res.data);
                toast("Blog created")
                handleClose()
                setAddBlogContextData(res)
            })
        }
    }
    

    return (
        <>
            <button className='btn btn-outline-info' onClick={handleShow}>Create Blog</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Create a Post</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <FloatingLabel controlId="title" label="Title">
                        <Form.Control type="text" placeholder="title" onChange={(e)=>{setBlog({...blog,title:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="description" label="Description">
                        <Form.Control type="text" placeholder="description" onChange={(e)=>{setBlog({...blog,description:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="image" label="Image">
                        <Form.Control type="file" placeholder="image" onChange={(e)=>{setBlog({...blog,image:e.target.files[0]})}}/>
                    </FloatingLabel>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={formSubmit}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default CreateBlog