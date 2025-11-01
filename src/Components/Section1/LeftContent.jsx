import React from 'react'
import HeroSection from './HeroSection'
import Arrow from './Arrow'

function LeftContent() {
    return (
        <div className='h-full w-1/3 flex flex-col justify-between'>

            <HeroSection />
            <Arrow />

        </div>
    )
}

export default LeftContent
