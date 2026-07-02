"use client"

import Link from "next/link"

const ProductCard = ({ item }) => {
  return (
    <Link href={`/products/${item.id}`}>
      <div className='w-full h-[400px] border border-zinc-300 rounded-2xl p-4'>
        <img className="w-full h-[200px] object-cover" src={item.thumbnail} />
        <h2 className="text-2xl font-semibold my-2">{item.title}</h2>
        <p>{item.desc}</p>
        <button onClick={() => {
          console.log("Buy request for item: ", item.id)
        }} className="bg-blue-800 text-white font-bold px-6 py-2 rounded-xl mt-2">Buy</button>
      </div></Link>
  )
}

export default ProductCard