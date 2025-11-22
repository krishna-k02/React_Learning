import { createSlice } from "@reduxjs/toolkit";

let initialState = {
    data: [],
}

let userSlice = createSlice({
    name: 'Slice1',
    initialState,
    reducers: {
        loaduser:(state,actions)=>{state.data=actions.payload}
    }
})


export const {loaduser} =userSlice.actions;
export default userSlice.reducer;