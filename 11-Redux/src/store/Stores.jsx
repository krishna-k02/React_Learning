import {configureStore} from '@reduxjs/toolkit'
import counterslice from './Slice1'


const stores=configureStore({
    reducer:{
        slice1:counterslice
    }
})

export default stores;