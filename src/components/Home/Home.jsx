import React, { useEffect } from 'react'
import "./Home.css"
import MultiItemCarousel from './MultiItemCarousel'
import ShopCard from '../Shop/ShopCard'
import { useDispatch, useSelector } from 'react-redux'
import { getAllShoptAction } from '../State/Shop/Action'
import { useNavigate } from 'react-router-dom'

const shops = [1, 1, 1,] //Take the dummy array
const Home = () => {
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt")
  const { shop } = useSelector(store => store)

  const navigate = useNavigate()
  console.log("shop", shop)
  useEffect(() => {

    dispatch(getAllShoptAction(jwt));
  }, []
  );


  return (
    <div className='pb-10'>
      <section className='relative flex flex-col justify-center banner -z-50 item-center'>
        <div className='w-[50w] z-10 text-center'>
          <p className='z-10 py-5 text-2xl lg:text-6xl fond-bold' >Grocery Items</p>
          <p className='z-10 text-xl text-bg-gray-50 lg:text-4xl'>Buy & Enjoy Your Items</p>
        </div>
        <div className='absolute top-0 left-0 right-0 cover'>

        </div>
        <div className='fadout'></div>
      </section>

      <section className='p-10 lg:py-10 lg:px-20'>
        <p className='py-3 pb-10 text-2xl font-semibold text-gray-400'>Top Grocery Items</p>
        <MultiItemCarousel />
      </section>
      <section className='px-5 pt-10 lg:px-20'>
        <h1 className='pb-8 text-2xl font-semibold text-gray-400'>Shopping with Handpicked Favorites</h1>
        <div className='flex flex-wrap items-center justify-around gap-5'>
          
            { shop.shops?.map((item) => (
              <ShopCard key={item.id} item={item} />
            ))}



        </div>
      </section>



    </div>
  )
}

export default Home