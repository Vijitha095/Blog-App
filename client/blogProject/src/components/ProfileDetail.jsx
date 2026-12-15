import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useParams } from 'react-router-dom';
import { getProfile, getUserData,addFollower,removeFollower } from '../api/fetchApi';
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { followContext } from '../ContextApi';

function ProfileDetail() {

    const [profile,setProfile]=useState({
        id:"",bio:"",profile_pic:"",user:{}
    })

    const [followers,setFollowers]=useState([])
    const [user,setUser]=useState({
        id:"",username:""
    })

    const {id}=useParams()

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'application/json'
    }

    const {followContextData,setFollowContextData,unfollowContextData,setUnfollowContextData}=useContext(followContext)

    useEffect(()=>{
        getProfile(id,header).then((res)=>{
            console.log(res.data);
            setProfile(res.data)
            setFollowers(res.data.followers_list)
        })

        getUserData(header).then((res)=>{
            console.log(res.data);
            setUser(res.data)
        })

    },[followContextData,unfollowContextData])
    
    const result=followers?.filter((res)=>(res.id==user.id)).length>0
    console.log(result);


    const follow=()=>{
        addFollower(id,header).then(res=>{
            console.log(res.data);
            toast("Followed")
            setFollowContextData(res)
        })
    }

    const unFollow=()=>{
        removeFollower(id,header).then(res=>{
            console.log(res.data);
            toast("Unfollowed")
            setUnfollowContextData(res)
        })
    }
    

    return (
        <div className='w-100 d-flex justify-content-center mt-5' >
            <div className='w-25'>
                <Card style={{ width: '100%' }}>
                    <Card.Img variant="top" src={profile.profile_pic} />
                    <Card.Body>
                        <Card.Title>{profile.user.username}</Card.Title>
                        <Card.Text>
                           {profile.bio}
                        </Card.Text>
                            {
                                result?
                                     <Button variant="primary" onClick={unFollow}>Unfollow</Button>
                                :
                                     <Button variant="success" onClick={follow}>Follow</Button>
                            }
                    </Card.Body>
                </Card>
            </div>
        </div>
    )
}

export default ProfileDetail