import React, { useRef, useState } from 'react'
import axios from 'axios'
import './AddUser.css'
import { Navigate, useNavigate } from 'react-router-dom'
import uservalidation from '../../common/userValidation/userValidation.js'
import Swal from 'sweetalert2';
import { useSelector } from 'react-redux'


const AddUser = ({ value }) => {
    const { setModlaOpen, submitType, editUserData,token } = value
    const nameError = useRef(null)
    const emailError = useRef(null)
    const passwordError = useRef(null)
    const confirmPasswordError = useRef(null)
    // const token = useSelector(state => state.admin.token)
    const [userData, setUserData] = useState(editUserData || {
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
    const navigate = useNavigate()
    function subimtData() {
        if (submitType === 'addUser') {
            console.log('kdkfjkjk')
            const userAfterValidation = uservalidation(userData)
            if (userAfterValidation.status) {
                // console.log('last data',userAfterValidation)
                console.log(userData)

                axios.post('http://localhost:5000/user/register', userData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )
                    .then(res => {
                        setModlaOpen(false)
                        Swal.fire({
                            title: "Success!",
                            text: "Registration completed!",
                            icon: "success",
                            confirmButtonText: "OK"
                        })
                    })
                    .catch(err => {

                        console.log('errir;', err)
                        Swal.fire({
                            title: "Error!",
                            text: err.response?.data?.message,
                            icon: "error"
                        });
                    });


            }
            nameError.current.innerText = userAfterValidation.name
            emailError.current.innerText = userAfterValidation.email
            passwordError.current.innerText = userAfterValidation.password
            confirmPasswordError.current.innerText = userAfterValidation.confirmPassword
        } else {
            const nameRejex = /^[A-Za-z ]{3,30}$/;
            const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&*]).{6,}$/;
            if (!nameRejex.test(userData.name)) return nameError.current.innerText = 'Enter a valid '
            if (!passwordRegex.test(userData.password)) return passwordError.current.innerText = 'it is a weak password'
            axios.post('http://localhost:5000/admin/editUser', userData,
                 {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
            )
                .then(res => {
                    setModlaOpen(false)
                    Swal.fire({
                        title: "Success!",
                        text: res.data.message,
                        icon: "success",
                        confirmButtonText: "OK"
                    })
                })


        }


    }

    return (
        <div className='main'>
            <div className="container">
                {/*-- Title section */}
                <div className="title">{submitType == 'addUser' ? 'Add User' : 'Edit User'} <i onClick={() => { setModlaOpen(false) }} className="material-icons">close</i></div>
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
                                type="text" name="username" placeholder="Enter your username" value={userData.name} />
                            <p className='errormsg' ref={nameError}></p>
                        </div>
                        {/*-- Input for Email */}
                        <div className="input-box">
                            <span className="details">Email</span>
                            <input onChange={handleEmail}
                                type="email" name="email" id="email" value={userData.email} placeholder="Enter your email" readOnly={submitType == 'editUser'} />
                            <p className='errormsg' ref={emailError}></p>
                        </div>
                        {/* -- Input for Password -- */}
                        <div className="input-box">
                            <span className="details">Password</span>
                            <input onChange={handlePassword}
                                type="password" name="password" id="password" value={userData.password} placeholder="Enter your password" />
                            <p className='errormsg' ref={passwordError}></p>
                        </div>
                        {/* -- Input for Confirm Password -- */}
                        {submitType == 'addUser' &&
                            <div className="input-box">
                                <span className="details">Confirm Password</span>
                                <input onChange={handleConfirmPassword}
                                    type="password" name="cpassword" id="cpassword" placeholder="Confirm your password" />
                                <p className='errormsg' ref={confirmPasswordError}></p>
                            </div>
                        }

                    </div>
                    {/* -- Submit button -- */}
                    <div className="button">
                        <input onClick={subimtData} type="submit" value={submitType == 'addUser' ? 'Add User' : 'Save Edits'} />
                    </div>
                    {/* </form> */}
                </div>
            </div>
        </div>

    )
}

export default AddUser
