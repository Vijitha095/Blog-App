import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { createNewProfile } from '../api/fetchApi';
import { toast } from 'react-toastify';

function CreateProfile() {

    const [show, setShow] = useState(false);

    const [profile, setProfile] = useState({
        bio: "", profile_pic: ""
    })

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'multipart/form-data'
    }

    const formSubmit = () => {
        const { bio, profile_pic } = profile
        if (!bio || !profile_pic) {
            toast("Invalid input")
        }
        else {
            const formData = new FormData
            formData.append("bio", profile.bio)
            formData.append("profile_pic", profile.profile_pic)
            createNewProfile(formData,header).then(res=>{
                console.log(res.data);
                toast("Profile created")
                handleClose()
            })
        }
    }

    return (
        <>
            <button className='btn btn-outline-info' onClick={handleShow}>Create Profile</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Create Profile</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <FloatingLabel controlId="bio" label="Bio">
                        <Form.Control type="text" placeholder="title" onChange={(e) => { setProfile({ ...profile, bio: e.target.value }) }} />
                    </FloatingLabel>
                    <FloatingLabel controlId="image" label="Profile Pic">
                        <Form.Control type="file" placeholder="profile_pic" onChange={(e) => { setProfile({ ...profile, profile_pic: e.target.files[0] }) }} />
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

export default CreateProfile