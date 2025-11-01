import React from 'react'
import RightCardContent from './RightCardContent'

function RightCard(props) {
    return (
        <div className='relative h-full shrink-0 w-80 bg-red-400 
        rounded-4xl overflow-hidden'>

            <img className='h-full w-full object-cover' src={props.img} alt='' />

            <RightCardContent tag={props.tag} id={props.id} color={props.color} />


        </div >
    )
}

export default RightCard
