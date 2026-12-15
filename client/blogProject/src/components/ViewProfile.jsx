import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { getUserProfile } from '../api/fetchApi';
import FollowersList from './FollowersList';

function ViewProfile() {

  const [profile,setProfile]=useState({
      user:{}
  })

  const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    'Content-type': 'application/json'
  }

  useEffect(()=>{
    getUserProfile(header).then(res=>{
      console.log(res.data);
      setProfile(res.data)
    })
  },[])

  console.log(profile);
  

  return (
    <div className='w-100 d-flex justify-content-center align-items-center mt-5'>
      <div className='w-25'>
        <Card style={{ width: '100%' }}>
          <Card.Img variant="top" src={`http://127.0.0.1:8000/${profile.profile_pic}`} />
          <Card.Body>
            <Card.Title>{profile.user.username}</Card.Title>
            <Card.Text>
              {profile.bio}
            </Card.Text>
            <div className='d-flex justify-content-around'>
            <FollowersList/>
            <i className="fa-regular fa-pen-to-square fa-xl mt-3"></i>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  )
}

export default ViewProfile