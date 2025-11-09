import React, {useState, useEffect} from 'react'
import { useAuth } from '../contexts/authContext'
import { useNavigate } from 'react-router-dom'
import Dashboard from "./Dashboard"


// export default function PrivateRoute() {
export default function PrivateRoute({to='/login', show=true, props=null}) {
    const { currentUser, setAllValues} = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        // currentUser ? console.log("Are you the one I'm seeing?.", currentUser) : console.log("No user found")
        // if(!currentUser){
        if(!currentUser || !show){
            if(props) setAllValues(props())
            // const timerId = setTimeout(() => navigate('/login'), 3000);
            const timerId = setTimeout(() => navigate(to), 3000);
            return () => clearTimeout(timerId);
            // navigate('/login')
        }
      }, [currentUser, props, show, to, navigate])
      
    // return currentUser ? <Dashboard /> : ""
    return currentUser && show ? <Dashboard /> : ""
}
