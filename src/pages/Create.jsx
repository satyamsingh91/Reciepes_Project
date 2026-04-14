import { nanoid } from 'nanoid'
import  { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { RecipeContext} from '../context/ReciepeContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Create = () => {
  const navigate=useNavigate()
   const {register,handleSubmit,reset}= useForm()
   const {data,setData}=useContext(RecipeContext)

   const SubmitHandler= (reciepe)=>{
    reciepe.id=nanoid()
    // const copydata=[...data]
    // copydata.push(reciepe)
    // setdata(copydata)
    setData([...data,reciepe])
    toast.success("new Reciepe Created ")
    reset()
    navigate("/reciepes")

   }


  return (
    <form onSubmit={handleSubmit(SubmitHandler)} >
         <input className=' block border-b outline-0 p-2' {...register("image")}
         type="url" 
         placeholder='Image Url'
    />
    <small className='text-red-400'>Error Shown </small>
        <input className=' block border-b outline-0 p-2' {...register("title")}
         type="text" 
         placeholder='Reciepe title' />
         <small className='text-red-400'>Error Shown </small>
          <textarea className=' block border-b outline-0 p-2' {...register("discription")}
         placeholder='Enter description' />
         <small className='text-red-400'>Error Shown </small>
          <textarea className=' block border-b outline-0 p-2' {...register("ingradients")}
         placeholder='Enter ingradients seperated  by comma' />
         <small className='text-red-400'>Error Shown </small>
         <textarea className=' block border-b outline-0 p-2' {...register("instruction")}
         placeholder='Enter instruction' />
         <small className='text-red-400'>Error Shown </small>
          <select className=' block border-b outline-0 p-2 bg-gray-800' {...register("category")}
         >
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Supper">Supper</option>
            <option value="Dinner">Dinner</option>
         </select>
         <input className=' block border-b outline-0 p-2' {...register("Chef")}
         type="text" 
         placeholder='Chef Name' />

         <button className='block mt-5 bg-gray-900 text-white px-4 py-2 rounded '>Save Reciepe</button>
    </form>
  )
}

export default Create
