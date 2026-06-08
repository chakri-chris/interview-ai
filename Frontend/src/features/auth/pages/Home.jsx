import React from 'react'
import {useNavigate} from 'react-router'
import {useAuth} from '../hooks/useAuth';

const Home = () => {
    const navigate = useNavigate();
    const auth = useAuth();
    const { handleLogout } = auth;
    const onLogin = async () =>{
        navigate('/login');
    }
    const onRegister = async () =>{
        navigate('/register');
    }
  return (
    <>
    <div>Home Page</div>
    <p>
        Welcome to the Home Page! This is a protected route that only authenticated users can access. Please login or register to continue.
    </p>
    <button className="button" onClick={onLogin}>
        Login
    </button>
    <button className="button" onClick={onRegister}>Register</button>

    </>
  )
}

export default Home