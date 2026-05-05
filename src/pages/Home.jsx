import React from 'react'
import Header from '../components/Header'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getBookAPI } from '../redux/slices/bookSlice'
import { addToReadingList } from '../redux/slices/readingListSlice'
import { Link } from 'react-router-dom'


function Home() {
  const dispatch = useDispatch()

  const { books } = useSelector((state) => state.bookReducer)
  const readingList = useSelector((state) => state.readingReducer.list)
  const [showBook, setShowBook] = useState(false)
  const [searchTerm, setSearchTerm] = useState("");


  const handleSearch = () => {
    dispatch(getBookAPI(searchTerm))
    setShowBook(true)

  }
  const filteredBooks = books.filter((item) =>
    item.title?.toLowerCase().includes(searchTerm.toLowerCase())
  )
  const isBookAdded = (title) => { return readingList.some(item => item.title === title) }

  return (
    <>

      <div className='items-center justify-items-center'>
        <div className='my-6 items-center'>
          <h1 className='text-center text-3xl font-bold text-amber-950 p-3'  >Welcome to Book Library!!! </h1>
          <p className=' text-center text-xl font-medium text-amber-800'>Search Your Book here</p>
          <div className='flex items-center text-center justify-center mt-4 gap-2 '>
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className='bg-white border rounded p-2 border-amber-950 text-xl  outline-none focus:ring-2 focus:ring-amber-800 ' type="text" placeholder='Input Book' />
            <button onClick={handleSearch} className='bg-amber-800 border  border-amber-950 text-white p-2 rounded hover:bg-white hover:text-black transition-colors' >Search</button>
            <Link to={"/readinglist"}  className='bg-amber-800 border  border-amber-950 text-white p-2 rounded hover:bg-white hover:text-black transition-colors' >ReadingLst</Link>

          </div>
        </div>
        {
          showBook ? (
            searchTerm ? (
              filteredBooks.length > 0 ? (
                <div className='grid'>
                  {filteredBooks.map((item, index) => (
                    <div key={index} className="max-w-2xl border border-amber-50 shadow rounded p-3 md:mb-2">
                      <div className="flex flex-col justify-center items-center mt-4">
                        <h1 className="text-amber-700 font-bold text-2xl">{item.title}</h1>
                        <h2 className="text-amber-700 font-bold text-xl">Author: {item.author_name?.[0]}</h2>
                        <h2 className="text-amber-700 font-bold text-xl">First Publish Year: {item.first_publish_year}</h2>
                        <button
                          onClick={() => dispatch(addToReadingList(item))}
                          
                          className='p-2 mt-2 mb-5 border rounded font-bold transition-colors border-amber-800 text-amber-900 hover:bg-amber-900 hover:text-white'
                        >
                          {isBookAdded(item.title) ? 'Added to Reading List' : '+ Add to Reading List'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
                : (<div className='text-amber-700'>Loading</div>)
            ) : (
              <div className='text-amber-700'>No search name entered</div>
            )
          ) : (<div className='text-amber-700'>No Result found</div>
)
        }
      </div>
    </>
  )
}

export default Home