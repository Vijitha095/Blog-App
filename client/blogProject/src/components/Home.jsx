import { Link } from "react-router-dom"

function Home() {
    return (
        <div className='d-flex justify-content-around mt-5'>
            <Link to={'/reader'} className="text-decoration-none">
                <div className='border shadow p-5' >
                    <h5>Reader</h5>
                    <i class="fa-brands fa-readme fa-beat fa-2xl" style={{ color: " #7ed1dc" }}></i>
                </div>
            </Link>
            <Link to={'/writer'} className="text-decoration-none">
                <div className='border shadow p-5'>
                    <h5>Writer</h5>
                    <i class="fa-solid fa-file-pen fa-beat fa-2xl" style={{ color: " #88d9eb" }}></i>
                </div>
            </Link>
        </div>
    )
}

export default Home