import React, { useRef, useState, useMemo } from 'react'
import {Form, Button, Card, Alert} from 'react-bootstrap'
import { useAuth } from '../contexts/authContext'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import PrivateRoute from "./PrivateRoute";


export default function UpdateProfile(){
    const emailRef = useRef()
    const newEmailRef = useRef()
    const oldPassword = useRef()
    const newPassword = useRef()
    
    const {search} = useLocation()
    const query = useMemo(() => new URLSearchParams(search), [search])

    // const { currentUser, allMessages: {proceed, err, succ}, changeEmail, logout, setAllValues } = useAuth()
    const { currentUser, allMessages: {proceed, err, succ}, changeEmail, logout, setAllValues, resetValues } = useAuth()

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const type = query.get("type"), action = query.get("action")
    // console.log("This is the redirect. ")


    
    function handleEmail(e){
        e.preventDefault()
        
        if(oldPassword.current.value === "") return setError('Please enter your current password.')
        
        setLoading(true)
        let action = "change"
        if(changeEmail(newEmailRef.current.value, oldPassword.current.value)){
            logout()
            action = "verify"
        }
        navigate('/update-profile?type=email&action='+action)
    }

    async function handlePword(e){
        e.preventDefault()

        if(newPassword.current.value === "" || oldPassword.current.value === "") return setError('No password field should be left empty.')
        
        setLoading(true)
        await changeEmail("", oldPassword.current.value, newPassword.current.value)
        navigate('/update-profile?type=pword&action=change')
    }

   if(type === "email"){
        if(action === "change"){
            // console.log("Are you the one I'm seeing?", action)
            return (
                <>
                    <Card>
                        {error && <Alert variant="danger">{error}</Alert>}
                        {!currentUser ? <PrivateRoute to="/" show={false} props={() => resetValues()} /> : ""}
                        <h2 className="text-center mb-4">Update Email</h2>
                        <Form onSubmit={handleEmail}>
                            <Form.Group id="password">
                                {currentUser ? (<p>What is the password to your current email <em>({currentUser.email})</em>?</p>) : ""}
                                <Form.Control type="password" ref={oldPassword} placeholder='Enter current password..' />
                            </Form.Group>
                            <Form.Group id="email">
                        <p>Enter your New Email here.</p>
                                <Form.Control type="email" ref={newEmailRef} placeholder='name@example.com' required />
                            </Form.Group>
                            <Button disabled={loading} className="w-100" type="submit">Update</Button>
                        </Form>
                    </Card>
                    <div className="w-100 text-center mt-2"><Link to="/">Cancel</Link></div>
                </>
            )
        }
        if(action === "verify"){
            return (
                <>
                    <Card>
                        {!currentUser ? <PrivateRoute to="/" show={false} /> : ""}
                        <h2 className="text-center mb-4">Verification link sent.</h2>
                        <p>Check the inbox of the New Email address you provided & click on the verification link.</p>
                        <div className="w-100 text-center mt-2"><Link to="/">Okay</Link></div>
                    </Card>
                </>
            )
        }
    }
    if(type === "pword"){
        // console.log("Done updating..", currentUser, {proceed, err, succ})
        return (
            <>
                <Card>
                    {error && <Alert variant="danger">{error}</Alert>}
                    {succ.show && succ.messages.map((message, i) => (<Alert key={i} variant="success">{message}</Alert>))}
                    {err.show && err.messages.map((message, i) => (<Alert key={i} variant="danger">{message}</Alert>))}
                    {proceed && currentUser ? <PrivateRoute to="/" show={false} props={() => resetValues()} /> : ""}
                    <h2 className="text-center mb-4">Update Password</h2>
                    <Form onSubmit={handlePword}>
                        <Form.Group id="oldPassword">
                            <Form.Label>Current Password</Form.Label>
                            <Form.Control type="password" ref={oldPassword} autoFocus />
                        </Form.Group>
                        <Form.Group id="newPassword">
                            <Form.Label>New Password</Form.Label>
                            <Form.Control type="password" ref={newPassword} />
                        </Form.Group>
                        <Button disabled={loading} className="w-100" type="submit">Update</Button>
                    </Form>
                </Card>
                <div className="w-100 text-center mt-2"><Link to="/">Cancel</Link></div>
            </>
        )
    }
    if(type === "set-mess"){
        return (
        <>
            <Card>
            <div className="w-100 text-center mt-2"><Button className="w-100" onClick={() => setAllValues({currentUser, allMessages:{
            proceed: false,
            err: {state: true, messages: []},
            succ: {state: true, messages: []}
        }})}>Reset Message</Button></div>
            </Card>
            <div className="w-100 text-center mt-2"><Link to="/">Cancel</Link></div>
        </>)
    }
}