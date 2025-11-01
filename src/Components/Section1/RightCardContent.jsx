import React from 'react'

function RightCardContent(props) {
    return (
        <div className='absolute top-0 left-0 w-full h-full 
        p-5 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full h-8 w-8 
            flex justify-center items-center text-xl font-semibold'>{props.id + 1}</h2>

            <div>
                <p className='text-white mb-8 text-lg leading-relaxed'> Lorem ipsum, dolor sit amet consectetur adipisicing elit. Hic ad alias odio perferendis error aut.</p>
                <button style={{ backgroundColor: props.color }} className=' text-white font-medium px-5 py-2 rounded-full'>{props.tag}</button>
                <button style={{ backgroundColor: props.color }} className='ml-25 text-white font-medium px-3 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
        </div>
    )
}

export default RightCardContent
