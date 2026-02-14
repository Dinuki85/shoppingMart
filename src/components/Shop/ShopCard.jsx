import { Card, Chip, IconButton } from '@mui/material'
import React from 'react'
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToFavourite } from '../State/Authentication/Action';
import { isPresentInFavorites } from '../config/logic';

const ShopCard = ({ item }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt")
  const { auth } = useSelector(store => store.auth)

  const handleAddToFavourite = () => {
    if (!item?.id) {
      console.log("Shop ID is missing!", item);
      return;
    }
    dispatch(addToFavourite(jwt, item.id));
  };

  const handleNavigateToresturant = () => {
    if (item.open) {
      navigate(`/shop/${item.address.city}/${item.name}/${item.id}`)
    }
  }

  return (
    <Card className=' w-[18rem] '>
      {/* FIX: classame -> className */}

        {/* FIX: prevent images[2] crash */}
        <div className={`${true ? 'cursor-pointer' : "cursor-not-allowed"} relative`}>

  {item.images && item.images[2] && (
    <img
      className='w-full h-[10rem] rounded-t-md object-cover'
      src={item.images[2]}
      alt={item.name}
    />
  )}

        <div className="relative">
          <Chip
            size="small"
            label={item.open ? "Open" : "Closed"}
            color={item.open ? "success" : "error"}
            variant="filled"
          />
        </div>
      </div>

      <div className='justify-between w-full p-4 textPart lg:flex'>
        <p onClick={handleNavigateToresturant} className='text-lg font-semibold cursor-pointer'>{item.name}</p>
        <p className='text-sm text-gray-500'>{item.description}</p>
      </div>

      <div>
        <IconButton onClick={handleAddToFavourite}>
          {/* FIX: prevent undefined favorites */}
          {isPresentInFavorites(auth?.favourites || [], item)
            ? <FavoriteIcon />
            : <FavoriteBorderIcon />
          }
        </IconButton>
      </div>
    </Card>
  )
};

export default ShopCard
