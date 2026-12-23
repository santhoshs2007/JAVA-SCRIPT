import React from 'react'
import'./style.css'

const Card = () => {
  return (
    <div className='parent'>
        <div className='photo'><img src="https://m.media-amazon.com/images/I/61XJI+6P7fL._AC_UF1000,1000_QL80_.jpg" alt="" /></div>
        <div className='boxes'>
            <div className='box1'></div>
            <div className='box2'></div>
            <div className='box3'></div>
            <div className='box4'></div>
        </div>
        <div className='text'></div>
    </div>
  )
}

export default Card