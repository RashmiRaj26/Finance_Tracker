import React from 'react'
import Hader from './Hader'
import Footer from './Footer'

const Layouts = ({children}) => {
  return (
    <>
      <Hader></Hader>
      <div className='content'>
    {children}
      </div>
      <Footer></Footer>
    </>
  )
}

export default Layouts
