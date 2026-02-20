import { createSlice } from "@reduxjs/toolkit";



const adminSlice=createSlice({
    name:'admin',
    initialState:{
        admin:null,
        token:localStorage.getItem("adminToken")||null
    },
    reducers:{
        adminLogin:(state,action)=>{
            state.admin=action.payload.admin;
            state.token=action.payload.token;
            localStorage.setItem("adminToken", action.payload.token);
        },
        adminLogout:(state)=>{
            state.admin=null;
            state.token=null;
            localStorage.removeItem("adminToken")
        }

    }

})
export const{adminLogin,adminLogout}=adminSlice.actions
export default adminSlice.reducer