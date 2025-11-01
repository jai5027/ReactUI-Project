import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

function RightContent(props) {
    return (
        <div id='right' className='h-full rounded-4xl overflow-x-auto 
        p-6 w-2/3 flex flex-nowrap gap-5 '>

            {props.users.map((item, idx) => {
                return <RightCard key={idx} id={idx} img={item.img} tag={item.tag} color={item.color} />
            })}

        </div>
    )
}

export default RightContent
