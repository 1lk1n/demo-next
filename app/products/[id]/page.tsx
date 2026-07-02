import React from 'react'

const ProductDetails = async ({ params }) => {
    const { id } = await params
    const res = await fetch("https://dummyjson.com/products/" + id)
    const data = await res.json()
    

    return (
        <div className='w-full h-screen flex justify-center items-center text-4xl text-red-700'>Product Detail: {data.title}</div>
    )
}

export default ProductDetails