import React from 'react'
import RightCard from './RightCard'

const Rightcontent = (props) => {
  console.log(props)
  return (
    <div id='right' className='h-full w-3/4 p-6 rounded-4xl overflow-x-auto flex flex-nowrap gap-10'>
      {props.user.map(function(elem, idx) {
        return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag}/>
      })}
    </div>
  )
}

export default Rightcontent
