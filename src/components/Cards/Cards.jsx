import { card } from '@nextui-org/react'
import React from 'react'
import img from '../../assets/nemo.png'
import zamontour from '../../assets/zamontour.png'
import imgbuxoro from '../../assets/buxoro.png'
import imgaqvo from '../../assets/aqvo.png'
import imgassi from '../../assets/assi.png'
import Sfood from '../../assets/S-food.png'
import './Cards.css'
function Cards() {
   const card = [
    {   
        id:1,
        imgage:img,
        title:"Nemoaviator.uz",
        progres:"Nemo bilan birga boling va sayohat qilinh yaxshilik ulashing va dunyoni kezing ",
         href:"https://www.nemoaviatrip.uz/",
       button:"Batafsil",
         prise:"9.32$"
    },
    {   
        id:2,
        imgage:zamontour,
        title:"Zamontour.uz",
        progres:"Zamontour bilan birga boling va sayohat qilinh yaxshilik ulashing va dunyoni kezing",
         href:"https://zamontour.uz/",
        button:"Batafsil",
         prise:"2.45$"
    },
    {   
        id:3,
          imgage:imgbuxoro,
          title:"Buxorodev.uz",
          progres:"Buxorodev.uz  bo'ling uyingizni honangizni qurt-qumursqalardan himoya qiling",
          href:"https://www.dezbuxoro.uz/",
        button:"Batafsil",
         prise:"5.43$"
    },
    {   
        id:4,
         imgage:imgaqvo,
        title:"Aqvo.uz",
        progres:"Aqvo.uz bilan birga bo'ling har xil taomlar va oziq-ovqatlarga buyurtiring!",
         href:"https://aqvo.uz/",
        button:"Batafsil",
         prise:"4.20$"
    },
    {   
        id:5,
         imgage:imgassi,
        title:"AssiTech.uz",
        progres:"AssiTech  bo'ling dorilarni korib nimaga ligini biling buyurtiring online biz esa sizlar bilanmiz",
         href:"https://www.assitech.uz/",
         button:"Batafsil",
         prise:"23.5$"
    },
    {   
        id:6,
         imgage:Sfood,
        title:"S-food.uz",
        progres:"S-food.uz  oziq-ovqa fast-foodlarni  buyurtiring masalliqlardaan bahramand boling!",
         href:"https://foods-react-router-dom.vercel.app/",
         button:"Batafsil",
         prise:"51.3$"
    },
   ]
return (
    <div className='Cards'>
        <div className='Cards__container  py-10 dark:bg-[#121212f6] text-black dark:text-[#f5f5f5] duration-700 bg-white'>
            <nav className='Cards__nav max-w-[1200px] mx-auto '>
                <ul className='items-center grid grid-cols-3 px-3 max-[630px]:grid max-[630px]:grid-cols-1 max-[1000px]:grid max-[1000px]:grid-cols-2 gap-5'>
                    {card.map((item) => (
                        <a href={item.href} key={item.id} target="_blank" rel="noopener noreferrer">
                            <li className='fancy-border-box  dark:bg-[#121212] bg-[#fff] dark-mode  p-5 rounded-[10px]'>
                                <img className='w-[400px] max-[1000px]:w-[100%] rounded-md hover:scale-105 hover:saturate-150 duration-1000 ease-in-out all 1s' src={item.imgage} alt={item.title} />
                                <h1 className='Cards__title  text-[30px] font-bold '>{item.title}</h1>
                                <p className='text-[15px] font-serif text-gray-500 w-[91.96%]'>{item.progres}</p>
                                <hr  className='my-3'/>
                                <span className='flex items-center justify-between'>
                                <button className='font-bold hover:underline duration-500   '>{item.button}</button>
                                <p className='Cards__prise text-[20px] font-medium'>{item.prise}</p>
                                </span>
                            </li>
                        </a>
                    ))}
                </ul>
            </nav>
        </div>
    </div>
)
}

export default Cards