import React from 'react'
import { Link } from 'react-router-dom'

const ReciepeCard = (props) => {
  const { id, image, title, discription, Chef } = props.reciepe

  return (
    <Link to={`/reciepes/details/${id}`} className='hover:scale-101 duration-150  w-[23vw] rounded overflow-hidden mr-3 mb-3  block'>
      
      <img 
        className='object-cover w-full h-[20vh]' 
        src={image} 
        alt={title} 
      />

      <h1 className=' mt-2 px-2 font-black'>{title}</h1>
      <small className='px-2 text-red-400 '>{Chef}</small>

      <p className='  px-2 pb-3  mt-2'>
        {discription?.slice(0, 100)}...
        <small className='text-blue-400 ml-1'> more</small>
      </p>

    </Link>
  )
}

export default ReciepeCard