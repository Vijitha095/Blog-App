import { useEffect, useState } from "react"
import { getUserProfile } from "../api/fetchApi"
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function FollowersList() {

    const [profile, setProfile] = useState({
        user: {}
    })

    const [followers, setFollowers] = useState([])
    console.log(followers);

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'application/json'
    }

    useEffect(() => {
        getUserProfile(header).then(res => {
            console.log(res.data);
            setProfile(res.data)
            setFollowers(res.data.followers_list)
        })
    }, [])

    return (
        <div>
            <button className='btn btn-warning' onClick={handleShow}>Followers <span>{profile.followers_count}</span></button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>

                </Modal.Header>
                <Modal.Body>
                    {
                        followers.length > 0 ?
                            followers.map(user => (
                                <>
                                    <img width={'20px'} height={'20px'} src="https://img.freepik.com/premium-vector/cute-woman-avatar-profile-vector-illustration_1058532-14592.jpg?w=360" alt="" />
                                    <h5>{user.username}</h5>
                                </>
                            ))
                        : <h6>No followers</h6>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    )
}

export default FollowersList