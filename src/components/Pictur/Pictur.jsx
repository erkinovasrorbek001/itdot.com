import React from 'react'
import './Pictur.css'
function Pictur() {
  return (
    <div className='Pictur'>
      <div className="Pictur__container bg-cover bg-center bg-no-repeat bg-[url('https://itdotcom.uz/module/Site/View/Template/itdotcom/images/bg-green-gradient.png')] dark:bg-none dark:bg-[#171616f6] shadow-md  ">
        <nav className='Pictur__nav px-2 max-w-[1200px] mx-auto h-[200px] items-center'>
            <h1 className='Pictur__title max-[455px]:text-[1.50rem] text-[2rem] text-[#f8f8f8] dark:text-[#f5f5f5] font-semibold pt-15'>Raqamli mahsulotlarni tarqatish</h1>
            <p className='Pictur__text text-[18px] max-[455px]:text-[14.5px] max-[455px]:w-[80%] w-[50%] text-[#f8f8f8] dark:text-[#f5f5f5]'>Biz biznesingizni rivojlantirish uchun qulay raqamli echimlarni taqdim etamiz.</p>
        </nav>
      </div>
    </div>
  )
}

export default Pictur