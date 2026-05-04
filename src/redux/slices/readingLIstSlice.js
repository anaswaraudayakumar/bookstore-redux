import { createSlice } from "@reduxjs/toolkit";

const readingListSlice = createSlice({
    name:'readingList',
    initialState:{
        list:[],
       
        searchTerm: ""
    },
    reducers:{
        //added to reading List
        addToReadingList:(state,action)=>{
            const exists = state.list.some(item=>item.title === action.payload.title)
           if(!exists){
             state.list.push(action.payload)
             
            }
            console.log(state);
            
        },
       //Remove from reading list
        removeReadingList:(state,action)=>{
          state.list = state.list.filter(item => item.title !== action.payload.title)
        },
        //search from reading list 
        searchReadingList:(state,action)=>{
            state.searchTerm = action.payload;

        },
        removeAllBooks:(state,action)=>{
          state.list = []
        }
    }
})

export const{ addToReadingList,removeReadingList,searchReadingList,removeAllBooks } = readingListSlice.actions
export default readingListSlice.reducer