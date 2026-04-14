import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { RecipeContext } from '../context/ReciepeContext'

const SingleReciepe = () => {
    const data=useContext(RecipeContext)
    const params=useParams()
    console.log(data,params.id);
  return (
    <div>
      
    </div>
  )
}

export default SingleReciepe
