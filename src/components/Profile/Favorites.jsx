import React from 'react'
import ShopCard from '../Shop/ShopCard'
import { useSelector } from 'react-redux'

export const Favorites = () => {
  const{auth} = useSelector(store=>store)
  return (
    <div className=''>
        <h1 className='py-5 text-xl font-semibold text-center'>My Favorites</h1>
    <div className='flex flex-wrap justify-center gap-3'>
        {
            auth.favorites.map((item)=><ShopCard item={item}/>)
        }
        </div>
        
    </div>
  )
}
