import React from 'react'

function ProductCard(props) {
  return (
    <div>
        <hr />
        <h3>{props.name}</h3>
        <h3>{props.price}</h3>
        <h3>{props.cat}</h3>
        <hr />
    </div>
  )
}

export default ProductCard