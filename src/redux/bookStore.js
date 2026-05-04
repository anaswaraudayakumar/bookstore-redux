import { configureStore } from "@reduxjs/toolkit";
import bookSlice from "../redux/slices/bookSlice"
import readingListSlice from "../redux/slices/readingListSlice"
const bookStore = configureStore({
    reducer:{
        bookReducer:bookSlice,
        readingReducer:readingListSlice 
    }
})

export default bookStore