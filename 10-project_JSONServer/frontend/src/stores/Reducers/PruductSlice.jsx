import { createSlice } from "@reduxjs/toolkit";

let initialState={
    data:[]
}
// console.log(initialState)
let PruductSlice=createSlice({
    name:"userSl",
    initialState,
    reducers:{
        // loadpruducts:((state,action)=>console.log(action.payload))
        loadpruducts:((state,action)=>{state.data=action.payload})

        // loadpruducts:((state,action)=>state.productSl.data=action.payload ),

    }
})

export default PruductSlice.reducer;
export const {loadpruducts}=PruductSlice.actions;