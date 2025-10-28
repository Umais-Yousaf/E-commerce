import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow, FaMobileButton } from 'react-icons/fa6'


const FooterLinks = [
    {
        title: "Home",
        link: "/#",
    },
    {
        title: "About",
        link: "/#about",
    },
    {
        title: "Contact",
        link: "/#contact",
    },
    
    {
        title: "Blog",
        link: "/#blog",
    },
    
    
] 

const Footer = () => {
  return (
    <div className='dark:bg-gray-950'>
      <div className="container">
        <div className="grid  md:grid-cols-3 pb-20 pt-5">
            {/*company detail*/}
            <div className='py-8 px-4'>
                <a
                    className='text-red-500 font-semibold tracking-widest text-2xl uppercase
                    sm:text-3xl'
                     href="#">
                        E~shop
                    </a>
                    <p className='text-gray-600 dark:text-white/70 lg:pr-24 pt-3'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium
                         sed eligendi.
                    </p>
                    <p className='text-gray-500 mt-4'>Made with 💝 by Nextgen-web works.</p>
                    <a href='https://www.instagram.com/nex_tgenweb?igsh=emprOXBvcjV0OXJ4'
                    target='_blank'
                    className='inline-block bg-red-500/90 text-white py-2 px-4 text-sm rounded-full '>Visit Our Instagram</a>
            </div>
            {/*footer links*/}
            <div className='col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pl-10'>
                <div className='py-8 px-4'>
                    <h1 className='text-4xl font-bold sm:text-left mb-3'>Important Links</h1>
                    <ul className='space-y-3'>
                        { FooterLinks.map((data, index) => (
                                    <li key={index}>
                                        <a href={data.link}
                                        className='text-gray-600 dark:text-gray-400 hover:dark:text-white hover:text-black
                                        duration-300'>
                                            {data.title}
                                        </a>

                                    </li>

                            ))
                        }
                    </ul>
                </div>
                {/*second col links*/}
                   <div className='py-8 px-4'>
                    <h1 className='text-4xl font-bold sm:text-left mb-3 mx-5'>Quick<br/> Links</h1>
                    <ul className='space-y-3'>
                        { FooterLinks.map((data, index) => (
                                    <li key={index}>
                                        <a href={data.link}
                                        className='text-gray-600 mx-5 dark:text-gray-400 hover:dark:text-white hover:text-black
                                        duration-300'>
                                            {data.title}
                                        </a>

                                    </li>

                            ))
                        }
                    </ul>
                </div>
                 {/*company address*/}
                 <div className='py-8 px-4 col-span-2 sm:col-auto'>
                    <h1 className='text-4xl font-bold sm:text-left mb-3'>Address</h1>
                        <div>
                            <div className="flex items-center gap-3">
                                <FaLocationArrow/>
                                <p>Islamabad E-11/2</p>
                         </div>
                         <div className='flex items-center gap-3 mt-6'>
                            <FaMobileButton />
                            <p>+92 3350016759</p>
                         </div>
                         {/*socila links*/}
                         <div className='flex items-center gap-3 mt-6'>
                            <a href="">
                                <FaInstagram className='text-3xl hover:text-red-500
                                duration-300'/>
                            </a>
                            <a href="">
                                <FaFacebook className='text-3xl hover:text-red-500
                                duration-300'/>
                            </a>
                            <a href="">
                                <FaLinkedin className='text-3xl hover:text-red-500
                                duration-300'/>
                            </a>
                         </div>
                        </div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
