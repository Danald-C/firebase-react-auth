import React, { useContext, useState, useEffect } from 'react'
import {  auth } from '../firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, sendPasswordResetEmail, updateEmail, updatePassword, EmailAuthProvider, reauthenticateWithCredential, sendEmailVerification, verifyBeforeUpdateEmail } from "firebase/auth";

const AuthContext = React.createContext()


export function useAuth(){
    const context = useContext(AuthContext)
    // console.log("Are you the one I'm seeing?.", useContext(AuthContext))
    return context
    // return AuthContext
}

export function AuthProvider({children}){
    const [value, setValue] = useState({
        currentUser: {},
        signup,
        login,
        logout,
        resetPassword,
        changeEmail,
        allMessages: {
            proceed: false,
            err: {state: true, messages: []},
            succ: {state: true, messages: []}
        },
        setAllValues,
        resetValues
    })
    
    /* const [currentUser, setCurrentUser] = useState({}) // useState accepts an initial state and returns two values: current state & function that updates the state. We can use array destructuring to assign these values to variables.
    const [allMessages, setallMessages] = useState({
        proceed: false,
        err: {state: true, messages: []},
        succ: {state: true, messages: []}
    }) */
    const [loading, setLoading] = useState(true) // Loading state to show a loading spinner while the user is being authenticated

    function setAllValues(allValues){
        // setCurrentUser(allValues.currentUser)
        // setallMessages(allValues.allMessages)

        setValue(allValues)
        
        // console.log("Our new reset, ", allValues.allMessages)
    }

    function resetValues(){
        value.allMessages.proceed = false
        value.allMessages.succ.show = false
        value.allMessages.succ.messages = []
        value.allMessages.err.show = false
        value.allMessages.err.messages = []

        setAllValues(value)
        return value
    }

    async function signup(email, password){
        await createUserWithEmailAndPassword(auth, email, password).then((userCredential) => {
            // Signed up 
            const user = userCredential.user;

            /* allMessages.succ.messages.push('You have successfully signed up.')
            allMessages.succ.show = true
            allMessages.proceed = true
            setCurrentUser(user) // Update the state
            setallMessages(allMessages) */
            
            value.currentUser = user
            value.allMessages.succ.messages.push('You have successfully signed up.')
            value.allMessages.succ.show = true
            value.allMessages.proceed = true
            setValue(value)
            // console.log("Are you the one I'm seeing?", user)
            
            // navigate('/signup')
            // setLoading(false)
        }).catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            
            // console.log("Such a deep fail. ", errorMessage)
            let allErrsArr = [["auth/email-already-in-use", "auth/weak-password"], ["This email already exists", "Your password might be weak, try again"]], thisErr = ""
            for(let i=0; i<allErrsArr[0].length; i++){
                if(allErrsArr[0][i] === errorCode) thisErr = allErrsArr[1][i]
            }
            /* allMessages.err.messages.push(thisErr+'. Failed to sign up')
            allMessages.err.show = true
            allMessages.proceed = false
            setallMessages(allMessages) */
            
            value.allMessages.err.messages.push(thisErr+'. Failed to sign up')
            value.allMessages.err.show = true
            value.allMessages.proceed = false
            setValue(value)

            // navigate('/signup')
        });

        return true
    }

    function login(email, password){
        signInWithEmailAndPassword(auth, email, password).then((userCredential) => {
            // Signed up
            const user = userCredential.user;

            // setCurrentUser(user) // Update the state

            value.currentUser = user
            setValue(value)

            setLoading(false)
          }).catch((error) => {
            // const errorCode = error.code;
            // const errorMessage = error.message;
            // ..
          });
    }

    function logout(){
        signOut(auth)
    }

    async function resetPassword(email){
        await sendPasswordResetEmail(auth, email).then(() => {
            /* allMessages.succ.messages.push('Check your inbox to complete this action.')
            allMessages.succ.show = true
            allMessages.proceed = true
            setallMessages(allMessages) */

            value.allMessages.succ.messages.push('Check your inbox to complete this action')
            value.allMessages.succ.show = true
            value.allMessages.proceed = true
            setValue(value)

            return true
        }).catch(error => {
            /* allMessages.err.messages.push('Could not complete this action.')
            allMessages.err.show = true
            allMessages.proceed = false
            setallMessages(allMessages) */

            value.allMessages.err.messages.push('Could not complete this action')
            value.allMessages.err.show = true
            value.allMessages.proceed = false
            setValue(value)

            return false
        })
    }

    // async function changeEmail(email, password){
    async function changeEmail(email="", oldPassword=null, newPassword=null){
    // const changeEmail = async (email, oldPassword) => {
               const user = auth.currentUser;
            //    try {
                //    console.log("Email updated successfully. ", user);
                   const credential = EmailAuthProvider.credential(user.email, oldPassword);
                   await reauthenticateWithCredential(user, credential).then(() => {}).catch((error) => {
                        //   console.log("Error reauthenticating user: ", error)
                          value.allMessages.succ.messages.push('Password could not be recognized.')
                   })
                   
                   // Send verification email (optional)
                   /* sendEmailVerification(user, email).then(data => {
                    }).catch(error => {
                        console.log("Error sending verification email: ", error)
                        }); */
                        // Update the email
                        // await updateEmail(user, email)
                        
                        
                        // console.log("Password update failed. ")
                        if(!newPassword){
                            await verifyBeforeUpdateEmail(user, email).then(() => {
                                return true
                            }).catch((error) => {
                                value.allMessages.err.messages.push('Something went wrong. Please check the email you provided. Email update failed.')
                                value.allMessages.err.show = true
                                value.allMessages.proceed = false
                                setValue(value)
                                return false
                            })
                        }else{
                            await updatePassword(user, newPassword).then(() => {
                                /* allMessages.succ.messages.push('Your password has successfully been updated.')
                                allMessages.succ.show = true
                                allMessages.proceed = true
                                setallMessages(allMessages) */
                                
                                value.allMessages.succ.messages.push('Your password has successfully been updated.')
                                value.allMessages.succ.show = true
                                value.allMessages.proceed = true
                                setValue(value)
                                return true
                            }).catch((error) => {
                                /* allMessages.err.messages.push('Could not update your password.')
                                allMessages.err.show = true
                                allMessages.proceed = false
                                setallMessages(allMessages) */
                                console.error("Error updating email:", error);
                                
                                value.allMessages.err.messages.push('Could not update your password. Try checking your password or logout and login again.')
                                value.allMessages.err.show = true
                                value.allMessages.proceed = false
                                setValue(value)
                                return false
                            });
                        }
                        // return true
                    // } catch (error) {
                    // return false
                // }
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, user => {
            // setCurrentUser(user) // Update the state
            setLoading(false)
            
            value.currentUser = user
            setValue(value)
        })

        return unsubscribe
    }, [/* value */]) // Unsubscribe from the listener when the component unmounts

    /* const value = {
        currentUser,
        signup,
        login,
        logout,
        resetPassword,
        changeEmail,
        allMessages,
        setAllValues
    } */
    
    /* return (
        <AuthContext.Provider value={value}>{<CheckContext />}</AuthContext.Provider>
    ) */
    return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>
}