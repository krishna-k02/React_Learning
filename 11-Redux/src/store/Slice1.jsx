import { createSlice } from "@reduxjs/toolkit";

const initialState={value:0}

const counterslice=createSlice({
    name:"slice1",
    initialState,
    reducers:{
        Increament:(state)=>{state.value=state.value+1},
        Decreament:(state)=>{state.value=state.value-1},
        Reset:(state)=>{state.value=0},
        CustomUpdate:(state,actions)=>{state.value=state.value+actions.payload}
    }
})


export const {Increament,Decreament,Reset,CustomUpdate}=counterslice.actions

export default counterslice.reducer;