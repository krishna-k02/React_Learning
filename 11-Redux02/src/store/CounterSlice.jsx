import { createSlice } from "@reduxjs/toolkit";


const CounterSlice = createSlice({
    name:'CounterSlice',
    initialState:{count:0},
    reducers:{
        Increnment:(state)=>{state.count = state.count+1},
        Descriment:(state)=>{state.count = state.count-1},
        Reset:(state)=>{state.count = 0}
    }
})

export const {Increnment,Descriment,Reset} = CounterSlice.actions;

export default CounterSlice.reducer;