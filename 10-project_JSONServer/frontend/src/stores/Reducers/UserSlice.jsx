import { createSlice } from "@reduxjs/toolkit";

let initialState={
    data:{
        data:[],
    }
}

let UserSlice=createSlice({
    name:"userSl",
    initialState,
    reducers:{
        postUser:((state,action)=>{state.data=action.payload})
    }
})

export default UserSlice.reducer;
export const {postUser}=UserSlice.actions;