import React, { useState } from 'react'
import Title from '../components/Title'
import { assets, dummyCarData } from '../assets/assets'
import CarCard from '../components/CarCard';


const Cars = () => {

  const [input, setInput] = useState('');

  return (
    <>
      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <Title title='Available Cars' subTitle="Browse our selection of premium vehicles available for your next adventure" />

        <div className='flex items-center bg-white px-4 mt-6 max-w-150 w-full h-12 rounded-full shadow'>
          <img src={assets.search_icon} alt='' className='w-4.5 h-4.5 mr-2' />
          <input onClick={(e) => setInput(e.target.value)} value={input} type='text' placeholder='Search by make,model, or features' className='w-full outline-none text-gray-800' />
          <img src={assets.filter_icon} alt='' className='w-4.5 h-4.5 ml-65' />
        </div>
      </div>

      <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <p className=''>Showing {dummyCarData.length} Cars</p>

        <div className='grid grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {dummyCarData.map((car, index)=>(
            <div key={index}>
                <CarCard car={car}/>
            </div>
          ))}
        </div>
      </div>
    </>
      )
}

      export default Cars