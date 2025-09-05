import React from 'react'
import img1 from '../../assets/images/des/pic1.png'
import img2 from '../../assets/images/des/pic2.png'
import img3 from '../../assets/images/des/pic3.png'

export default function Destination() {
 const item = [
    {
        img : img1,
        name : 'Rome, Italy',
        price : '5,42',
        trip : '10 Days Trip'
    },
    {
        img : img2,
        name : 'London, UK',
        price : '4,2',
        trip : '12 Days Trip'
    },
    {
        img : img3,
        name : 'Full Europe',
        price : '15',
        trip : '28 Days Trip'
    },

 ]
  return (
      <div className="min_section my-[1000px]">
        <div className="text-center">
            <div className="sub_head">Top Selling</div>
            <div className="heading">Top Destinations</div>
        </div>
        <div className="grid grid-cols-3 gap-10">
            {
                item.map((item,index)=>(
                    <div className="mt-12 shadow-2xl">
                        <img src={item.img} className='w-full h-100 object-cover rounded-t-[30px]' alt="" />
                        <div className="rounded-b-[30p]"></div>
                    </div>
                ))
            }
        </div>
    </div>
  )
}
