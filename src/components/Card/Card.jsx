import React from 'react'
import './Card.css'
function Card() {
    const data = [
        {
           id:1,
           title:'Innovatsiya',
           img:"https://itdotcom.uz/module/Site/View/Template/itdotcom/images/robot_arm.png",
           text:"Biz onlayn do'konlar va bozorlar orqali elektron savdoni rivojlantiramiz",
           button:"batafsil" 
        },
         {
           id:1,
           title:'Intilish',
           img:"https://itdotcom.uz/module/Site/View/Template/itdotcom/images/height_measure.png",
           text:"Daromad keltiradigan har bir loyihada muvaffaqiyatli natijaga e'tibor qarating",
           button:"batafsil" 
        },
         {
           id:1,
           title:'Hamkorlik',
           img:"https://itdotcom.uz/module/Site/View/Template/itdotcom/images/business_deal.png",
           text:"Biz O‘zbekiston va butun Markaziy Osiyoda hamkorlarni rivojlantirishga .",
           button:"batafsil" 
        },
    ]
  return (
    <div>
        <div className='bg-[url(https://itdotcom.uz/module/Site/View/Template/itdotcom/images/bg-blue-pattern.png)] dark:bg-none dark:bg-[#1e1d1d]'>
            <nav className='max-w-[1200px] mx-auto'>
                <div className='Card__box text-white px-3 flex items-center py-15  max-[820px]:flex-col max-[820px]:w-[100%] max-[820px]:text-center -pb-30 max-[820px]:text-wrap  justify-between'>
                    <h1 className='Card_title text-[40px]  font-bold max-[820px]:hidden'>Nima uchun ITDOTCOM?</h1>
                        <p className='Card__text w-[43%] text-right max-[820px]:hidden'>Biz rivojlanishga va zamon bilan hamnafas bo'lishga tayyor barchaga
o'zaro manfaatli hamkorlikni taklif qilamiz!</p>
                </div>
                <ul className='flex items-center justify-between px-5 max-[1000px]:flex-col    py-20 gap-10 rounded-md'>
                    
                    {data.map((item) => (
                        <li key={item.id} className='Card__item w-[500px] max-[1000px]:w-[400px] max-[600px]:w-[90%] max-[980px]:w-[70%] max-[980px]:mt-5  dark:bg-[#282626f6] nth-[2]:scale-110 dark:border-[#0e0707] border-2 bg-white border-[#ffffff]  hover:scale-105 rounded-2xl  duration-700 ease px-5 py-3 '>
                            <h3 className='Card__title text-[#003A42] dark:text-[#f5f5f5] text-[30px] text-center '>{item.title}</h3>
                            <img className='w-[80%] mx-auto  h-auto cursor-pointer  duration-700 ease-in 1s ' src={item.img} alt={item.title} />
                            <p className='text-[15px] font-extralight w-[100%] text-center text-[#121212] dark:text-[#f5f5f5]'>{item.text}</p>
                            <button className='Card__button  text-[#003A42] font-bold uppercase text-center dark:text-[#f5f5f5] flex mx-auto mt-5 hover:underline '>{item.button}</button>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    </div>
  )
}

export default Card