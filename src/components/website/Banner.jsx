import React from 'react'
import BannerImg from '../../assets/images/banner.png'
import bannerTop from '../../assets/images/banner_top.png'
import { FaPlay } from "react-icons/fa";

export default function Banner() {
    return (
        <>
            <img src={bannerTop} className='absolute top-0 right-0 z-[-1] ' alt="" />
            <div class="grid grid-cols-12 pt-5 items-center  " >
                <div className='col-span-5' >
                    <h6 className="text-base uppercase mb-4 font-[700] text-secondary " >Best Destinations around the world</h6>
                    <div className='font-volkhav text-[70px] leading-none font-[900] text-dark '><p>Travel, enjoy</p> <p className='py-2' >and live a new</p> <p>and full life</p></div>
                    <p className=" mt-4 md:pe-[120px] text-light text-[14px] leading-5.5">Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.</p>
                    <div className="flex mt-4 gap-8">
                         <button class="btn btn-primary  ">Find Out More</button>
                         <button className='flex justify-center items-center  gap-3 '><span className="flex-center animate-pulse  red_shadow text-[10px] text-white bg-secondary rounded-full w-10 h-10"> <FaPlay/> </span> <span class="text-light text-[14px]" >Play Demo</span> </button>
                    </div>
                </div>
                <div className='col-span-7 flex justify-end ' >
                    <img src={BannerImg} className='w-[650px] max-w-full h-auto drug_img' />
                </div>
            </div>
        </>
    )
}
