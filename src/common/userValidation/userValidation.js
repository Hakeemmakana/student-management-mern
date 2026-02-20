import { useState } from "react";

const uservalidation = (data) => {
    console.log(data)
    const { name, email, password, confirmPassword } = data

    const nameRegex = /^[A-Za-z ]{3,30}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    // uppercase,lowercase,number,spetial,min6
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&*]).{6,}$/;
    let validate=true
    const userError={}
    if (!nameRegex.test(name)) {
        userError.name="Invalid name"
        validate=false
    }else{
        userError.name=''
    }
    if (!emailRegex.test(email)) {
        userError.email="Invalid email"
        validate=false
    }else{
        userError.email=''
    }
    if (!passwordRegex.test(password)) {
        userError.password='Weak password'
        validate=false
    }else{
         userError.password=''
    }
    if (password !== confirmPassword||!password) {
        userError.confirmPassword='Password not match'
        validate=false
    }else{
        userError.confirmPassword=''
    }

    if(!validate){
       userError.status=false
    }else{
       userError.status=true
    }
    return userError
}

export default uservalidation