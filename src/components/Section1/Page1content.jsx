import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {
  return (
    <div className='flex items-center gap-10 pb-1 pt-6 px-18 h-[90vh]'>
      <Leftcontent />
      <Rightcontent user={props.user}/>
    </div>
  )
}

export default Page1content
