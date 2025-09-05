import React from 'react'
import Box1 from '../../assets/images/cat/box1.png'
import Box2 from '../../assets/images/cat/box2.png'
import Box3 from '../../assets/images/cat/box3.png'
import Box4 from '../../assets/images/cat/box4.png'
import Dish from '../../assets/images/cat/dish.png'
import Plane from '../../assets/images/cat/plane.png'
import Mic from '../../assets/images/cat/mic.png'
import Settings from '../../assets/images/cat/settings.png'

export default function Category() {

 const item = [
    {   
        image : Dish,
        box : Box1,
        title : 'calculated wheather',
        desc : 'Built Wicket longer admire do barton vanity itself do in it.'
    },
    {   
        image : Plane,
        box : Box2,
        title : 'best flights',
        desc : 'Engrossed listening. Park gate sell they west hard for the.'
    },
    {   
        image : Mic,
        box : Box3,
        title : 'Local Events',
        desc : 'Barton vanity itself do in it. Preferd to men it engrossed listening. '
    },
    {   
        image : Settings,
        box : Box4,
        title : 'customiazation',
        desc : 'We deliver outsourced aviation services for military customers'
    }
 ]

  return (
    <div className="min_section">
        <div className="text-center">
            <div className="sub_head">Category</div>
            <div className="heading">We Offer Best Services</div>
        </div>

        <div className="cat_boxes grid grid-cols-4 gap-20 mt-10  text-center">
    {
            item.map((item,index)=>(
                  <div className=' group relative' >
                      <div key={index} className="py-[40px] cursor-pointer bg-white relative hover:shadow-xl transition duration-400 ease-in-out z-[2] rounded-bl-[40px] rounded-br-[40px]">
                        <div className="top relative  flex justify-center mx-auto w-fit mb-4 ">
                            <img src={item.image}  className='relaive w-20 h-20 w-max z-1' alt="" />
                        </div>
                        <h4 className='text-dark text-base mb-2 capitalize font-[600]' >{item.title}</h4>
                        <p className='px-[40px] text-light text-[14px]' >{item.desc}</p>
                    </div>
                        <div className="bg-secondary opacity-0 group-hover:opacity-[1]  transition ease-in-out duration-800 z-[1] w-18 h-18 rounded-t-[30px] absolute bottom-[-20px] left-[-30px]  "></div>
                  </div>
                ))
            }
        </div>

    </div>
  )
}
