import React from 'react'

function Header() {
  return (
    <>
    <div style={{width:"100%" }} className='grid grid-cols-2 py-2 text-center justify-between items-center '>
      <h1 className='text-2xl text-blue-700'>BookLibrary</h1>
      <div className='flex gap-2'>
        <input className=" block border rounded border-blue-300 bg-white text-black p-2 focus:ring-blue-600  " type="text" placeholder='Search '/>
        <button className='border rounded border-blue-800 mx-2 p-2  bg-blue-400 text-white'>Search</button>
      </div>
    </div>
    </>
  )
}

export default Header