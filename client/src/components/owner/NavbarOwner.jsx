import React from 'react'
import { Link } from 'react-router-dom'
import { assets, dummyUserData } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'

const NavbarOwner = () => {

  const {user} = useAppContext(); 

  return (
    <div className='flex items-center justify-between px-5 md:px-10 py-4 text-gray-700 border-b border-borderColor
    relative transition-all'>
        <Link to='/'>
            <img src={assets.logo} alt='' className='h-6'></img>
        </Link>

        <p>Welcome, {user?.name || "Owner"} </p>
    </div>
  )
}

export default NavbarOwner