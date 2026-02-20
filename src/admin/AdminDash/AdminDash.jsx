import React, { useEffect } from 'react'
import './AdminDash.css'
import axios from 'axios'
import { useState } from 'react'
import Swal from 'sweetalert2'
import AddUser from '../addUser/AddUser'
import { adminLogout } from '../../../backend/reduxToolkit/adminSlice.js'
import { useDispatch, useSelector } from 'react-redux'


const AdminDash = () => {
    const [data, setData] = useState([])
    const [count,setCount]=useState(0)
    const [isModalOpen, setModlaOpen] = useState(false)
    const [submitType, setSubmitType] = useState('')
    const [editUserData, setEditUserData] = useState(null)
    const [searchVal,setSearchVal]=useState('')
      const token=useSelector(state=>state.admin.token)
    useEffect(() => {
        // console.log(searchVal)
        axios.get('http://localhost:5000/admin/userDetails',{params:{searchVal},
        headers: {
        Authorization: `Bearer ${token}`,
      }})
            .then(res => {
                setData(res.data)
            })

    }, [searchVal,isModalOpen,count])
    function addUser() {
        setModlaOpen(true)
        setEditUserData(null)
        setSubmitType('addUser')
    }

    function editUser(user) {
        setModlaOpen(true)
        setSubmitType('editUser')
        setEditUserData(user)
        console.log(a)
    }
    function deleteUser(id) {
        
        Swal.fire({
            title: "Are you sure?",
            text: "This user will be permanently deleted",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
            cancelButtonText: "Cancel",
        })
            .then(res => {
                if (res.isConfirmed) {
                    
                    axios.post('http://localhost:5000/admin/deleteUser', {id},
                         {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                    )
                        .then(res => {
                            Swal.fire({
                                title: "Success!",
                                text: res.data.message,
                                icon: "success",
                                confirmButtonText: "OK"
                            })
                            setCount(count+1)
                        })
                        .catch(err => {
                            console.log('deleted')
                            Swal.fire({
                                title: "Error!",
                                text: err.response.data.message,
                                icon: "error"
                            });
                        })
                }
            })
    }

    function handleSearch(e){
        
        setSearchVal(e.target.value.toLowerCase())

    }
     const dispatch=useDispatch()
  function logout(){
   dispatch(adminLogout());
  navigate('/login');
  }
    return (
        <>
            <div className="container1">
                <div className="table-responsive">
                    <div className="table-wrapper">
                        <div className="table-title">
                            <div className="row">
                                <div className="col-xs-5">
                                    <h2>User <b>Management</b></h2>
                                </div>
                                <br />
                                <br />
                                <br />
                                <div className="col-xs-7">
                                    {/* <form action="/admin/logout" method="post">
                                    <button type="submit" className="btn btn-primary material-icons">Logout</button>
                                    <input value="" id="admessage" type="text" hidden />

                                    <div className="alert alert-success d-flex justify-content-center" role="alert">

                                    </div>

                                </form> */}
                                    {/* <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#staticBackdrop3">
                                    <i className="material-icons" style={{height: '5px'}}>&#xE147;</i> Add New User
                                </button> */}
                                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
                                        {/* <form action="/admin/search" method="post" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}> */}
                                            <input
                                                type="search"
                                                id="search"
                                                name="search"
                                                onChange={handleSearch}
                                                className="form-control"
                                                placeholder="Search users..."
                                                style={{ width: '300px' }}
                                            />

                                            {/* <button
                                                type="submit"
                                                className="btn btn-success "
                                            > Search </button> */}
                                        {/* </form> */}
                                        <button className="btn btn-primary navBtn" onClick={addUser}>Add User</button>
                                        <div className='navBtn'>

                                            <button className="btn btn-danger navBtn" onClick={logout}>logout</button>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                    <table className="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Profile</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>

                            {data.map((user, index) => (
                                <tr key={user._id}>
                                    <td>{index + 1}</td>
                                    {user.image?
                                    <td><img src={user.image}  className='profile'></img></td>:
                                    <td><div className='profile'><h1 style={{marginLeft:'10px'}}>{user.name[0].toUpperCase()}</h1></div></td>}
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>

                                    <td>
                                        <i type="button" className="material-icons" onClick={() => editUser(user)}>&#xE3C9;</i>
                                        <i type="button" className="material-icons" onClick={() => deleteUser(user._id)}>&#xE5C9;</i>
                                    </td>
                                </tr>
                            ))}


                        </tbody>
                    </table>
                </div>
            </div>
            {isModalOpen &&

                <AddUser value={{ setModlaOpen, submitType, editUserData,token }} />
            }
        </>


    )
}

export default AdminDash