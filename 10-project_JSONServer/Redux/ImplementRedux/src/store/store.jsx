import {configureStore} from '@reduxjs/toolkit';
import userslice from './UserSlice'


let stores=configureStore({
    reducer:{
        slice1:userslice
    }
})

export default stores;