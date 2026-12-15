import ReaderNav from './ReaderNav'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { getAllBlogs } from '../api/fetchApi';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';


function ReaderHome() {

  const [blogs, setBlogs] = useState([])

   const header = {
      "Authorization": `token ${sessionStorage.getItem("token")}`,
      'Content-type': 'application/json'
    }

  useEffect(() => {
    getAllBlogs(header).then((res) => {
      console.log(res.data);
      setBlogs(res.data)
    })

  }, [])




  return (
    <div>
      <ReaderNav />

      <div className='m-5 row'>
        {
          blogs.length > 0 ?
            blogs.map((blog) => (

              <div className='col'>
                <Card style={{ width: '18rem' }}>
                  <Card.Img variant="top" src={blog.image} height={'250px'}/>
                  <Card.Body>
                    <Card.Title>{blog.title}</Card.Title>
                    <Card.Text>
                     
                    </Card.Text>
                    <Link to={`/blog/${blog.id}`} className='btn btn-primary'>Read</Link>
                  </Card.Body>
                </Card>
              </div>

            ))
          : <h5>No blogs</h5>
        }
      </div>

    </div>
  )
}

export default ReaderHome