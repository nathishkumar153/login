import React from 'react'

const Helloo = () => {
    const names = ['Vijay','oviya' ,'Ajith' ];

  return (
      <div>
      <h2>Actor List</h2>
      {names.map((name, index) => (
        <p key={index}>{name}</p>
      ))}
    </div>
  )
}

export default Helloo