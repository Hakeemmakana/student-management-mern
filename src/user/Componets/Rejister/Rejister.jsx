import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import './Rejister.css'
import uservalidation from '../../../common/userValidation/userValidation.js'
import { Navigate, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2';
import { useSelector } from 'react-redux'


const Rejister = () => {
    const navigate = useNavigate()
    const token = useSelector((state) => state.user.token)
    useEffect(() => {
        if (token) navigate('/user/')

    }, [token])
    const nameError = useRef(null)
    const emailError = useRef(null)
    const passwordError = useRef(null)
    const confirmPasswordError = useRef(null)
    const [userData, setUserData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    function handleUserName(e) {
        setUserData({
            ...userData,
            name: e.target.value
        })
    }
    function handleEmail(e) {
        setUserData({
            ...userData,
            email: e.target.value
        })
    }
    function handlePassword(e) {
        setUserData({
            ...userData,
            password: e.target.value
        })
    }
    function handleConfirmPassword(e) {
        setUserData({
            ...userData,
            confirmPassword: e.target.value
        })
    }

    function subimtData() {
        const userAfterValidation = uservalidation(userData)
        if (userAfterValidation.status) {
            // console.log('last data',userAfterValidation)
            console.log(userData)
            axios.post('http://localhost:5000/user/register', userData)
                .then(res => {
                    Swal.fire({
                        title: "Success!",
                        text: "Registration completed!",
                        icon: "success",
                        confirmButtonText: "OK"
                    }).then(() => {
                        navigate('/user/login');  // navigate after popup closes
                    });
                })
                .catch(err => {
                    console.log('errir;', err)
                    Swal.fire({
                        title: "Error!",
                        text: err.response.data.message,
                        icon: "error"
                    });
                });

        } else {



        }
        nameError.current.innerText = userAfterValidation.name
        emailError.current.innerText = userAfterValidation.email
        passwordError.current.innerText = userAfterValidation.password
        confirmPasswordError.current.innerText = userAfterValidation.confirmPassword

    }

    return (
        <div className="container">
            {/*-- Title section */}
            <div className="title">Registration</div>
            <div className="content">
                {/*-- Registration form */}
                {/* <form onsubmit="return validateForm()" action="/user/register" method="post"> */}
                <input value="" id="message" name="message" hidden />
                <div className="user-details">
                    {/*-- Input for Username */}
                    <div className="input-box">
                        <span
                            className="details">Username</span>
                        <input onChange={handleUserName}
                            type="text" name="username" placeholder="Enter your username" />
                        <p className='errormsg' ref={nameError}></p>
                    </div>
                    {/*-- Input for Email */}
                    <div className="input-box">
                        <span className="details">Email</span>
                        <input onChange={handleEmail}
                            type="email" name="email" id="email" placeholder="Enter your email" />
                        <p className='errormsg' ref={emailError}></p>
                    </div>
                    {/* -- Input for Password -- */}
                    <div className="input-box">
                        <span className="details">Password</span>
                        <input onChange={handlePassword}
                            type="password" name="password" id="password" placeholder="Enter your password" />
                        <p className='errormsg' ref={passwordError}></p>
                    </div>
                    {/* -- Input for Confirm Password -- */}
                    <div className="input-box">
                        <span className="details">Confirm Password</span>
                        <input onChange={handleConfirmPassword}
                            type="password" name="cpassword" id="cpassword" placeholder="Confirm your password" />
                        <p className='errormsg' ref={confirmPasswordError}></p>
                    </div>

                </div>
                {/* -- Submit button -- */}
                <div className="button">
                    <input onClick={subimtData} type="submit" value="Register" />
                </div>
                {/* </form> */}
            </div>
        </div>
    )
}

export default Rejister
