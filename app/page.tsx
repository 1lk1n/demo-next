import ProductCard from '@/components/products/ProductCard'
import Link from 'next/link'

const Homepage = async () => {
  const res = await fetch("https://dummyjson.com/products")
  const data = await res.json()

  return (
    <>
      <h1>Products</h1>
      <div className='w-full h-screen grid grid-cols-3 gap-4 text-lg p-5 text-cyan-700'>
        {data.products.map(item => <ProductCard item={item} />)}
      </div>
    </>
  )
}

export default Homepage