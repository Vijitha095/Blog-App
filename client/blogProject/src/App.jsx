import './App.css'
import './bootstrap.min.css'
import {Routes,Route} from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import { ToastContainer } from 'react-toastify'
import Home from './components/Home'
import ReaderHome from './components/ReaderHome'
import WriterHome from './components/WriterHome'
import ReaderBlogDetail from './components/ReaderBlogDetail'
import WritersList from './components/WritersList'
import ProfileDetail from './components/ProfileDetail'
import WriterBlogDetail from './components/WriterBlogDetail'
import ViewProfile from './components/ViewProfile'

function App() {
  

  return (
    <>
      
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='reg' element={<Register/>}/>
        <Route path='home' element={<Home/>}/>
        <Route path='reader' element={<ReaderHome/>}/>
        <Route path='writer' element={<WriterHome/>}/>
        <Route path='blog/:id' element={<ReaderBlogDetail/>}/>
        <Route path='writers/list' element={<WritersList/>}/>
        <Route path='profile/:id' element={<ProfileDetail/>}/>
        <Route path='writer/blog/:id' element={<WriterBlogDetail/>}/>
        <Route path='view/profile' element={<ViewProfile/>}/>
      </Routes>
      <ToastContainer/>
    </>
  )
}

export default App
