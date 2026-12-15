import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { listAllProfiles } from '../api/fetchApi';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function WritersList() {

    const [profiles, setProfiles] = useState([])

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'application/json'
    }

    useEffect(() => {
        listAllProfiles(header).then((res) => {
            console.log(res.data);
            setProfiles(res.data)
        })
    }, [])

    return (
        <div className='w-100 row m-5'>
            {
                profiles.length > 0 ?
                    profiles.map((profile) => (
                        <div className='col'>
                            <Card style={{ width: '18rem' }}>
                                <Card.Img variant="top" src={profile.profile_pic}/>
                                <Card.Body>
                                    <Card.Title>{profile.user.username}</Card.Title>
                                    <Card.Text>
                                       {profile.bio}
                                    </Card.Text>
                                    <Link to={`/profile/${profile.id}`} className='btn btn-primary'>View</Link>
                                </Card.Body>
                            </Card>
                        </div>
                    ))
                    : <h6>No writers</h6>
            }
        </div>
    )
}

export default WritersList