import React from "react";
import Signup from "./Signup";
import Login from "./Login";
import {  Container } from 'react-bootstrap'
import { AuthProvider } from "../contexts/authContext"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PrivateRoute from "./PrivateRoute";
import ForgotPassword from "./ForgotPassword";
import UpdateProfile from "./UpdateProfile";

function App() {
  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: "100vh"}}>
        <div className="w-100" style={{ maxWidth: '400px' }}>
              <Router>
                <AuthProvider>
                    <Routes>
                      <Route exact path="/" element={<PrivateRoute />} />
                      <Route path="/update-profile" element={<UpdateProfile />} />
                      <Route path="/signup" element={<Signup />} />
                      <Route path="/Login" element={<Login />} />
                      <Route path="/forgot-password" element={<ForgotPassword change='yes' />} />
                    </Routes>
                </AuthProvider>
              </Router>
          {/* <Signup /> */}
        </div>
      </Container>
  )
}

export default App;
