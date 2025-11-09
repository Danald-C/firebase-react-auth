import React, { useState } from 'react'
import { useAuth } from '../contexts/authContext'
import {Button, Card, Alert} from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'

export default function Dashboard() {
    const { currentUser, logout } = useAuth()
    const [error, setError] = useState('')
    const navigate = useNavigate()

    async function handleLogout(){
        setError('')

        try{
            await logout()
            navigate('/login')
        }catch{
            setError('Failed to log out')
        }
    }
    
    return (
        <>
        <Card>
            <Card.Body>
                <h2 className="text-center mb-4">Profile</h2>
                {error && <Alert variant="danger">{error}</Alert>}
                <strong>Email:</strong> {currentUser.email}
                <Link to="/update-profile?type=email&action=change" className="btn btn-primary w-100 nt03">Update Email</Link>
                <Link to="/update-profile?type=pword&action=change" className="btn btn-primary w-100 nt03">Update Password</Link>
                <div className="w-100 text-center mt-2">
                    <Link to="/update-profile?type=set-mess&action=change" className="btn btn-primary w-100 nt03">Reset Message</Link>
                </div>
                <div className="w-100 text-center mt-2">
                    <Button onClick ={handleLogout}>Log Out</Button>
                </div>
            </Card.Body>
        </Card>
        </>
    )
}
