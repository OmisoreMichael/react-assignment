import React from 'react'


function Item({id, title, price, category, image, rate}) {
  return (
    <div className='component'>
    <div >
      <img src={image} alt ="" width = {100} height= {100}/>
      <h3>{title}</h3>
      <p>${price}</p>
      <p>{category}</p>
      <p>{rate}</p>
    </div>
    </div>
  )
}

export default Item

