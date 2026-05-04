import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


// asynchronus action should be dispatch by Components
export const getBookAPI = createAsyncThunk("books/getBookAPI",
     async(searchKey)=>{
    const result = await axios.get(`https://openlibrary.org/search.json?q=${searchKey}`)
    console.log(result);
    return result.data.docs
    
})


const bookSlice= createSlice({
    name:'books',
    initialState:{
        loading:true,
        books:[],
        dummyBooks:[],
        error:""
    },
    reducers:{
        //action added to wishlist
        
        
    },
    extraReducers:(builder)=>{
        builder.addCase(getBookAPI.pending,(state,action)=>{
            state.loading = true;
            state.books = [];
            state.dummyBooks=[]
            state.error="" ;
        })
        builder.addCase(getBookAPI.fulfilled,(state,action)=>{
            state.loading = false;
            state.books = action.payload ;
            state.dummyBooks=action.payload
            state.error="" ;
        })
        builder.addCase(getBookAPI.rejected,(state,action)=>{
            state.loading = false;
            state.books = [] ;
            state.dummyBooks=[]
            state.error="Failed to fetch books" ;
        })
        
    }
    
})


export default bookSlice.reducer
 