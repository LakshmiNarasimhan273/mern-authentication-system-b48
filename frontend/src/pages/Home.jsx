import React from 'react'
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    }
  return (
    <div className='container mt-5'>
        <div className='card shadow p-5 text-center'>
            <p className='text-success'>You're successfully logged in</p>

            <button onClick={handleLogout} className='btn btn-outline-danger'>Logout</button>
        </div>

    </div>
  )
}

export default Home