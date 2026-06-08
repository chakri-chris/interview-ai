import React from 'react'
import '../auth.form.scss'
import {useNavigate , Link} from 'react-router'
import {useState} from 'react';
import {useAuth} from '../hooks/useAuth';
const Login = () => {
    const navigate = useNavigate();
    const auth = useAuth();
    const { loading , handleLogin } = auth;
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [error,setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await handleLogin({email,password});
        if (!result.success) {
            setError(result.message);
            return;
        }
        navigate('/');
    }
    if(loading){
        return (<main><h1>Loading...</h1></main>
        )
    }
    return (
        <>
        <main className="login-page">

            <div className="bg-shape shape-1"></div>
            <div className="bg-shape shape-2"></div>
            <div className="bg-shape shape-3"></div>

            <div className="hero-section">

                <div className="form-container">

                    <h2>Welcome Back</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Email</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="Enter your password"
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                            />
                        </div>

                        {error && (
                            <p className="form-error">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="button primary-button"
                        >
                            Login
                        </button>
                    </form>

                    <p className="register-link">
                        Don't have an account?
                        <Link to="/register">
                            Register
                        </Link>
                    </p>

                </div>

            </div>

        </main>
        </>
    );
};

export default Login;

