import React, { useEffect, useState } from 'react'
import './profile.css'
import axios from 'axios'
import AddUser from '../../../admin/addUser/AddUser'
import { useSelector } from 'react-redux'

const Profile = () => {
    const [userData, setUserData] = useState({})
    const [isModalOpen, setModlaOpen] = useState(false)
    const token = useSelector(state => state.user.token)
    useEffect(() => {
        // const token = localStorage.getItem('userToken')

        axios.get('http://localhost:5000/user/profile', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                setUserData(res.data.user)
                setProfileImage(res.data.user.image)
            })
    }, [isModalOpen])

    const [profileImage, setProfileImage] = useState(userData.image); // Default image


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64Image = reader.result;
                setProfileImage(base64Image);
                try {
                    const res = await axios.post(
                        "http://localhost:5000/user/uploadImage",
                        { image: base64Image, userId: userData._id },
                        {
                            headers: {
                                Authorization: `Bearer ${token}`,
                            },
                        }
                    );
                    console.log("Uploaded URL:", res.data.url);
                } catch (err) {
                    console.log(err);
                }
            };
            reader.readAsDataURL(file);

        }
    };

    // const uploadImageToServer = async () => {
    //     console.log(profileImage)
    //     try {
    //         const res = await axios.post("http://localhost:5000/user/uploadImage",
    //             { image: profileImage }
    //         );

    //         console.log("Uploaded URL:", res.data.url);
    //     } catch (err) {
    //         console.log(err);
    //     }
    // };
    const submitType = "editUser"
    function editProfile() {
        setModlaOpen(true)

    }
    return (
        <>
            <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
                <div className="text-center">

                    {/* Clickable Profile Image - Triggers file upload */}
                    <label htmlFor="imageUpload" style={{ cursor: 'pointer' }}>
                        <img
                            src={profileImage}
                            alt="Profile"
                            className="rounded-circle border border-5 border-warning shadow"
                            style={{ width: '180px', height: '180px', objectFit: 'cover' }}
                        />
                    </label>

                    {/* Hidden file input */}
                    <input
                        type="file"
                        id="imageUpload"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleImageChange}
                    />
                    <h2 className="mt-4 mb-1 fw-bold text-dark">{userData.name}</h2>
                    <p className="text-muted fs-5">{userData.email}</p>
                    <button className="btn btn-warning btn-lg mt-4 px-5" onClick={editProfile}>
                        Edit Profile
                    </button>

                </div>
            </div>
            {isModalOpen &&

                <AddUser value={{ setModlaOpen, submitType, editUserData: userData ,token}} />
            }
        </>
    )
}

export default Profile
