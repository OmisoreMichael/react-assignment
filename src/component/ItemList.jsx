import React from 'react'
import theItems from './itemapi.js'
import Item from './Item.jsx'



function ItemList() {
  return (
    <div className='wholecomponent'>
      {theItems.map(({id, title, price, category, image, rate}) => (
        <Item image = {image} title={title} price={price} category={category} rate={rate}/>
      ))}
    </div>
  )
}


export default ItemList

