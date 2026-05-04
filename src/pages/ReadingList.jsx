import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeAllBooks, removeReadingList, searchReadingList } from '../redux/slices/readingListSlice'
import { Link } from 'react-router-dom'

function ReadingList() {
    const { list, searchTerm } = useSelector(state => state.readingReducer)
    const dispatch = useDispatch()
    const filteredList = list.filter(item =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase())
    )


    return (
        <>
            <h1 className='text-center text-3xl font-bold text-amber-950 p-3'  >Saved Books </h1>
            <div className='flex items-center text-center justify-center mt-4 gap-2 '>
                <input value={searchTerm}
                    type="text" onChange={e => dispatch(searchReadingList(e.target.value))} 
                    className='bg-white border rounded p-2 border-amber-950  text-xl  outline-none focus:ring-2 focus:ring-amber-800 ' type="text" placeholder='Input Book' />

                <Link to={"/"} className='bg-amber-800 border  border-amber-950 text-white p-2 rounded hover:bg-white hover:text-black transition-colors' >Back to Home</Link>

            </div>
            {filteredList.length == 0 ? (<div className='text-center text-2xl font-bold text-amber-400 p-3' > No books saved</div>) 
            :
                (
                    <div className="flex justify-center mt-4">
                        <div className="  flex flex-col items-center text-center justify-center    mt-4  p-3  md:mb-2">
                            {
                                filteredList.map((item, index) => (
                                    <div key={index} className="flex flex-col justify-center shadow items-center gap-2 rounded p-2 mt-4">
                                        <h1 className="text-amber-700 font-bold text-2xl">{item.title}</h1>
                                        <h2 className="text-amber-700 font-bold text-xl">Author: {item.author_name?.[0]}</h2>
                                        <h2 className="text-amber-700 font-bold text-xl">First Publish Year: {item.first_publish_year}</h2>
                                        <button onClick={() => dispatch(removeReadingList(item))} className='p-2 mt-2 mb-5 border rounded  border-amber-800 font-bold text-amber-900 hover:bg-amber-900 hover:text-white '>Remove</button>
    
                                    </div>
                                ))
                            }
                        </div>
                    </div>)
            }
            {  
             filteredList.length != 0 &&
               
                <button onClick={() => dispatch(removeAllBooks())}  className='text-center border justify-end mx-6  text-3xl font-bold text-amber-950 p-3'  >Clear All books </button>}
        </>
    )
}

export default ReadingList