import React from 'react'
import { assets } from '../assets/assets';

const Footer = () => {
  return (

    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-50 text-sm text-gray-500'>
    <div className='flex flex-wrap justify-between item-start gap-8 pb-6 border-borderColor'>
        <div>
            <img src={assets.logo} alt="logo" className='h-8 md:h-9' />
            <p className='max-w-80 mt-3'>
                Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
            </p>

            <div className='flex items-center gap-5 mt-4'>
               <a href='#'><img src={assets.facebook_logo} className='w-6 h-6' alt='logo'></img></a>
               <a href='#'><img src={assets.instagram_logo} className='w-6 h-6' alt='logo'></img></a>
               <a href='#'><img src={assets.twitter_logo} className='w-6 h-6' alt='logo'></img></a>
               <a href='#'><img src={assets.gmail_logo} className='w-6 h-6' alt='logo'></img></a>

            </div>
        </div>

        <div>
            <h2 className='text-base font-medium text-gray-700 uppercase'>Quicks Links</h2>
            <ul className='mt-3 flex flex-col gap-2 text-sm'>
                <li><a href="#">Home</a></li>
                <li><a href="#">Browse Cars</a></li>
                <li><a href="#">List Your Car</a></li>
                <li><a href="#">About Us</a></li>
                
            </ul>
        </div>

        <div>
            <h2 className='text-base font-medium text-gray-700 uppercase'>Resources</h2>
            <ul className='mt-3 flex flex-col gap-2 text-sm'>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Insurance</a></li>
                
            </ul>
        </div>


        <div>
            <h2 className='text-base font-medium text-gray-700 uppercase'>Contacts</h2>
            <ul className='mt-3 flex flex-col gap-2 text-sm'>
                <li>1234 Luxury Drive</li>
                <li>San Francisco, CA 12503</li>
                <li>+1 0456678813</li>
                <li>info@example.com</li>
                
            </ul>
        </div>


        

       
    </div>
    <hr className='border-gray-300 mt-8' />
    <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
        <p>© {new Date().getFullYear()} <a href="https://prebuiltui.com">PrebuiltUI</a>. All rights reserved.</p>
        <ul className='flex items-center gap-4'>
            <li><a href="#">Privacy</a></li>
            <li>|</li>
            <li><a href="#">Terms</a> </li>
            <li>|</li>
            <li><a href="#">Cookies</a> </li>
        </ul>
    </div>
</div>
);
  
}

export default Footer