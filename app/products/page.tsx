// "use client"

import ProductCard from '@/components/products/ProductCard'
// import { useState, useEffect } from 'react'

const Products = async () => {
    // const [products, setProducts] = useState([])
    // const [errors, setErrors] = useState([])
    // const [loading, setLoading] = useState(false)
    const res = await fetch("https://dummyjson.com/products")
    const data = await res.json()

    // const getProducts = async () => {
    //     try {
    //         const res = await fetch("https://dummyjson.com/products")
    //         const data = await res.json()
    //         setProducts(data.products)
    //     } catch (error) {
    //         console.error(error)
    //     }
    // }

    // useEffect(() => {
    //     getProducts()
    // }, [])

    return (
        <div className='w-full h-screen flex justify-center items-center gap-4'>
            {data.products.map(item => <ProductCard item={item} key={item.id} />)}
        </div>
    )
}

export default Products