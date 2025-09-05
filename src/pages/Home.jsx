import React from 'react'
import Header from '../components/website/Header'
import Banner from '../components/website/Banner'
import Category from '../components/website/Category'
import Destination from '../components/website/Destination'

export default function Home() {
  return (
    <>
    <div className="main_wrapper container mx-auto px-[140px]">
      <Header/>
      <Banner/>
      <Category/>
      <Destination/>
    </div>
    </>
  )
}
