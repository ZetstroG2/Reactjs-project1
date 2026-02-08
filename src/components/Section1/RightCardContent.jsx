import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
        <h2 className='h-12 w-12 text-xl rounded-full font-semibold bg-white flex items-center justify-center'>{props.id+1}</h2>
        <div>
            <p className='text-shadow-4xs text-xl leading-relaxed mb-14 text-white'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem pariatur, voluptatum quod esse possimus facere!</p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-3 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
        </div>
      </div>
  )
}

export default RightCardContent
