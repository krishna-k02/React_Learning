import { createSlice } from "@reduxjs/toolkit";

let initialState={
    data:[]
}

let CartSlice=createSlice({
    name:"CartSlice",
    initialState,
    reducers:{
        postUser:((state,action)=>state.data=action.payload)
    }
})

export default CartSlice.actions;
export const {postUser}=CartSlice.reducer;