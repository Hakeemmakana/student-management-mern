import { createSlice } from "@reduxjs/toolkit";

const userSlice=createSlice({
    name:'user',
    initialState:{
        user:null,
        token:localStorage.getItem("userToken")||null
    },
    reducers:{
        userLogin:(state,action)=>{
            state.user=action.payload.user;
            state.token=action.payload.token
            localStorage.setItem("userToken", action.payload.token);
        },
        userLogout:(state)=>{
            state.user=null 
            state.token=null
            localStorage.removeItem("userToken")
        }
    }
})
export const{userLogin,userLogout}=userSlice.actions
export default userSlice.reducer