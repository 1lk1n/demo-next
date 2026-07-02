import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full py-4 px-6 flex justify-between items-center'>
        <h1>Shopping</h1>

        <Link href={"/login"}>Sign in</Link>
    </div>
  )
}

export default Navbar