import {useContext} from 'react';
import {AuthContext} from '../auth.context';
import {loginUser, registerUser, logoutUser, getMe as getMeService} from '../services/auth.api';

export const useAuth = () =>{
    const context = useContext(AuthContext);
    const {user,setUser,loading,setLoading} = context;
    const handleLogin = async ({email,password}) =>{
        setLoading(true);
        try{
            const data = await loginUser({email,password});
            setUser(data.user);
            return { success: true };
        }catch(err){
            console.error(err);
            const message = err?.response?.data?.message || err?.message || 'Login failed';
            return { success: false, message };
        }finally{
            setLoading(false);
        }
    }

    const handleRegister = async ({username,email,password}) =>{
        setLoading(true);
        try{
            const data = await registerUser({username,email,password});
            setUser(data.user);
            return { success: true };
        }catch(err){
            console.error(err); 
            const message = err?.response?.data?.message || err?.message || 'Registration failed';
            return { success: false, message };
        }finally{
            setLoading(false);
        }
    }

    const handleLogout = async () =>{
        setLoading(true);
        try{

            await logoutUser();
            setUser(null);
        }catch(err){
            console.error(err);
        }finally{
            setLoading(false);
        }
    }

    const getMe = async () =>{
        setLoading(true);
        try{
            const data = await getMeService();
            setUser(data.user);
        }catch(err){
            console.error(err);
        }finally{
            setLoading(false);
        }
    }

    return {user,loading,handleLogin,handleRegister,handleLogout,getMe}
}