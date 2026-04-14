import React, { useContext } from 'react'
import { RecipeContext } from '../context/ReciepeContext'
import ReciepeCard from '../component/ReciepeCard';

const Reciepes = () => {
  const { data } = useContext(RecipeContext);

  const renderreciepe = data.map(reciepe => (
   <ReciepeCard key={reciepe.id} reciepe={reciepe}/>
  ));

  return (
    <div className='flex flex-wrap '>
      {data.length >0 ? renderreciepe:"No Reciepes found"}
    </div>
  );
}

export default Reciepes;