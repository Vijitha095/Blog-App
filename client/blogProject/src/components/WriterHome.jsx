import WriterNav from './WriterNav'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { writerBlogs } from '../api/fetchApi';
import { useEffect, useState } from 'react';
import { useContext } from 'react';
import { addBlogContext } from '../ContextApi';
import { Link } from 'react-router-dom';

function WriterHome() {

  const [blogs, setBlogs] = useState([])

  const header = {
    "Authorization": `token ${sessionStorage.getItem("token")}`,
    'Content-type': 'application/json'
  }

  const {addBlogContextData}=useContext(addBlogContext)

  useEffect(() => {
    writerBlogs(header).then(res => {
      console.log(res.data);
      setBlogs(res.data)
    })
  }, [addBlogContextData])

  console.log(blogs);


  return (
    <div>
      <WriterNav />
      <div className='m-5 row'>
        {
          blogs.length > 0 ?
            blogs.map((blog) => (
              <div className='col'>
                <Card style={{ width: '100%' }}>
                  <Card.Img variant="top" src={`http://127.0.0.1:8000/${blog.image}`} height={'250px'}/>
                  <Card.Body>
                    <Card.Title>{blog.title}</Card.Title>
                    <Card.Text>
                      {blog.description}
                    </Card.Text>
                    <Link to={`/writer/blog/${blog.id}`} className='btn btn-primary'>View</Link>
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

export default WriterHome