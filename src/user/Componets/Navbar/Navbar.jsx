import React from 'react'
import './Navbar.css'
import { useDispatch } from 'react-redux'
import userAuth from '../../../../backend/middleware/userAuth.js'
import { userLogout } from '../../../../backend/reduxToolkit/userSlice.js'

const Navbar = () => {
  const dispatch=useDispatch()
  function logout(){
   dispatch(userLogout());
  navigate('/login');
  }
  return (
     <nav className="navbar navbar-expand-lg navbar-light bg-warning fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Welcome </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#carouselExampleCaptions">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#order">Orders</a>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Deals
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li><a className="dropdown-item" href="#">Action</a></li>
                  <li><a className="dropdown-item" href="#">Another action</a></li>
                  <li><a className="dropdown-divider"></a></li>
                  <li><a className="dropdown-item" href="#">Something else here</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link " href="#footer" tabIndex="-1" aria-disabled="true">Location</a>
              </li>
            </ul>
           
             <button onClick={logout} className="btn btn-success" >Logout</button> 
           
          </div>
        </div>
      </nav>
  )
}

export default Navbar
