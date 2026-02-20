import React, { useEffect, useState,useRef } from 'react'
import './login.css'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Swal from 'sweetalert2'
import { adminLogin,adminLogout } from '../../../backend/reduxToolkit/adminSlice.js'
import axios from 'axios'

const AdminLogin = () => {
const navigate = useNavigate()
  const token = useSelector((state) => state.admin.token)
  useEffect(() => {
    if (token) {
      navigate('/admin/', { replace: true });
    }
  }, [token, navigate]);
  const dispatch = useDispatch()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const emailRef = useRef()
  const passwordRef = useRef()
  function handleSubmit() {
    let valid = true
    if (password.length < 6) {
      console.log(passwordRef.current)
      passwordRef.current.innerText = 'Password must atleast 6 charecters'
      valid = false
    } else {
      passwordRef.current.innerText = ''
    }
    if (!emailRegex.test(email)) {
      emailRef.current.innerText = 'Plese enter valid email'
      valid = false
    } else {
      emailRef.current.innerText = ''
    }
    if (!valid) {
      return
    }
    axios.post('http://localhost:5000/admin/login', { email, password })
      .then(res => {
        Swal.fire({
          title: "Success!",
          text: "Login completed!",
          icon: "success",
          confirmButtonText: "OK"
        }).then(() => {
          dispatch(
            adminLogin({
              admin:'Admin',
              token: res.data.token
            })
          )
          // localStorage.setItem('userToken',res.data.token)

          navigate('/admin/')
        })
      })
       .catch(err => {
          
              Swal.fire({
                title: "Error!",
                text: err.response.data.message,
                icon: "error",
                confirmButtonColor: "#d33",
                confirmButtonText: "OK"
              });
            })
  }

  return (
    <div className='mainDiv'>
      <main>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-6 login-section-wrapper">
              <div className="brand-wrapper">

              </div>
              <div className="login-wrapper my-auto">
                <h1 className="login-title">Admin Log in</h1>
                <input type="hidden" id="loginmessage" value="" />
                {/* <form onsubmit="loginValidate()" action="/user/login" method="post"> */}

                <div className="form-group">
                  <label for="email">Email</label>
                  <input type="email" onChange={(e) => { setEmail(e.target.value) }} name="email" id="email" className="form-control" placeholder="email@example.com" />
                  <p ref={emailRef} style={{ color: 'red' }}></p>
                </div>
                <div className="form-group mb-4">
                  <label for="password">Password</label>
                  <input type="password" onChange={(e) => { setPassword(e.target.value) }} name="password" id="password" className="form-control" placeholder="enter your passsword" />
                  <p ref={passwordRef} style={{ color: 'red' }}></p>
                </div>
                <input name="login" id="login" onClick={handleSubmit} className="btn btn-block login-btn" type="submit" value="Login" />
                {/* </form> */}
                {/* <a href="#!" className="forgot-password-link">Forgot password?</a> */}
                {/* <p className="login-wrapper-footer-text">Don't have an account? <a href="/user/register" className="text-reset">Register here</a></p> */}
              </div>
            </div>
            <div className="col-sm-6 px-0 d-none d-sm-block">

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminLogin
