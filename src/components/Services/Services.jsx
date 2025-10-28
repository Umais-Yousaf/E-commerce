import React from 'react'
import {
    FaCarSide,
    FaHeadphonesAlt,
    FaWallet,
    FaCheckCircle,
}   from "react-icons/fa";

const ServicesData = [
    {
        id: 1,
        icon: <FaCarSide className='text4xl md:text-5xl text-red-600' />,
        title: "Free Shipping",
        description: "Free Shipping On All Order",

    },
     {
        id: 2,
        icon: <FaCheckCircle className='text4xl md:text-5xl text-red-600' />,
        title: "Safe Money",
        description: "30 Days Money Back",

    },
     {
        id: 3,
        icon: <FaWallet className='text4xl md:text-5xl text-red-600' />,
        title: "Secure Payment",
        description: "All Payment Secure",

    },
     {
        id: 4,
        icon: <FaHeadphonesAlt className='text4xl md:text-5xl text-red-600' />,
        title: "Online Support 24/7",
        description: "Technical Support 24/7",

    },
]

const Services = () => {
  return (
   <div>
      <div className="container mt-14 md:mt-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 gap-y-8">
            {ServicesData.map((data) => (
                    <div className='flex flex-col items-start sm:flex-row gap-4'>
                        {data.icon}
                        <div>
                            <h1 className='lg:text-xl font-bold'>{data.title}</h1>
                            <h1 className='text-gray-400 text-sm'>{data.description}</h1>
                        </div>
                      </div>
                ))
            }
        </div>
      </div>
    </div>
  ) 
}

export default Services
