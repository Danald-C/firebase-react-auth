import React, { useRef, useState, useMemo } from 'react'
import {Form, Button, Card, Alert} from 'react-bootstrap'
import { useAuth } from '../contexts/authContext'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import PrivateRoute from "./PrivateRoute";


// export default function ForgotPassword(){
export default function ForgotPassword(change){
    const {search} = useLocation()
    const query = useMemo(() => new URLSearchParams(search), [search])

    const emailRef = useRef()
    // const { resetPassword } = useAuth()
    const { resetPassword, allMessages: {proceed, err, succ}, resetValues } = useAuth()
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    // const urlRequest = query.get("change") === "yes" ? true : false
    const urlRequest = change === "yes" ? true : false

    async function handleSubmit(e){
        e.preventDefault()

        try{
            setMessage('')
            setError('')
            setLoading(true)
            await resetPassword(emailRef.current.value)
            // setMessage('Check your inbox to complete this action')
            navigate('/forgot-password')
        }catch{
            setError('Failed to reset password')
        }
        setLoading(false)
    }

    return (
        <>
            <Card>
                <h2 className="text-center mb-4">Password Reset</h2>
                {error && <Alert variant="danger">{error}</Alert>}
                {message && <Alert variant="success">{message}</Alert>}
                {succ.show && succ.messages.map((message, i) => (<Alert key={i} variant="success">{message}</Alert>))}
                {err.show && err.messages.map((message, i) => (<Alert key={i} variant="danger">{message}</Alert>))}
                {proceed && !urlRequest ? <PrivateRoute to="/" show={false} props={() => resetValues()} /> : ""}
                <Form onSubmit={handleSubmit}>
                    <Form.Group id="email">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" ref={emailRef} required autoFocus />
                    </Form.Group>
                    <Button disabled={loading} className="w-100" type="submit">Reset Password</Button>
                </Form>
                <div className="w-100 text-center mt-3"><Link to="/login">Login</Link></div>
            </Card>
            <div className="w-100 text-center mt-2">Need an account? <Link to="/Signup">Sign Up</Link></div>
        </>
    )
}