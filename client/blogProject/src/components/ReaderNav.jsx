import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function ReaderNav() {
  return (
    <div>
         <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">
                <i class="fa-brands fa-readme fa-beat fa-2xl" style={{ color: " #7ed1dc" }}></i>
            Reader Home
          </Navbar.Brand>
          <Link to={'/writers/list'} className='btn btn-outline-info'>Writers</Link>
        </Container>
      </Navbar>
    </div>
  )
}

export default ReaderNav