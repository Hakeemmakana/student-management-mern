import { configureStore } from "@reduxjs/toolkit";
import userReducer from '../reduxToolkit/userSlice.js'
import adminReducer from'../reduxToolkit/adminSlice.js'
const store=configureStore({
    reducer:{
        user:userReducer,
        admin:adminReducer
    }
})
export default store