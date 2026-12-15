import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import CreateProfile from './CreateProfile';
import CreateBlog from './CreateBlog';
import ViewProfile from './ViewProfile';
import { listAllProfiles,getUserData } from '../api/fetchApi';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function WriterNav() {

  const [profiles,setProfiles]=useState([])
  const [user,setUser]=useState({})

   const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    'Content-type': 'application/json'
  }

  useEffect(()=>{
    listAllProfiles(header).then(res=>{
      console.log(res.data);
      setProfiles(res.data)
    })

    getUserData(header).then(res=>{
      console.log(res.data);
      setUser(res.data)
    })
  },[])

    const result=profiles.length > 0 ?profiles.filter((prof)=>(prof.user.id==user.id)).length>0 : console.log('no profiles');
    
    console.log(result);
    

  return (
    <div>
        <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">
               <i class="fa-solid fa-file-pen fa-beat fa-2xl" style={{ color: " #88d9eb" }}></i>
            Writer Home
          </Navbar.Brand>

            {

              result?
                <Link to={'/view/profile'} className='btn btn-outline-info'><i class="fa-regular fa-user"></i>View Profile</Link>
              :
                 <CreateProfile/>
            }
           
            

            <CreateBlog/>

        </Container>
      </Navbar>
    </div>
  )
}

export default WriterNav