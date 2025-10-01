import React from 'react';
import './Header.css';

function Header({ isDarkMode }) {
 

  return (
    <div className='Header   pt-20  '>
      <div className='Header__container bg-cover dark:bg-[#121212f6] bg-[#fff] pb-[30px]'>
        <nav className='Header__nav max-[935px]:flex-col max-[935px]:text-center  px-3 pt-10 mx-auto max-w-[1200px] bg-no-repeat flex items-center  '>
         <div >

          <h1 className='Header__title leading-18 text-[3.20rem] max-[608px]:text-[2.20rem] max-[370px]:text-[25px] max-[330px]:text-[15px] max-[350px]:w-[70%] max-[350px]:mx-auto max-[390px]:text-[1.80rem] max-[1190px]:text-[3rem] max-[935px]:text-[3rem] max-[1150px]:text-[2.80rem] max-[1030px]:text-[2.30rem] max-[1000px]:text-[2rem] max-[1000px]:leading-15 max-[1090px]:text-[2.60rem]  uppercase w-[100%] text-black dark:text-[#f5f5f5] '>
           <span className='font-bold dark:text-white text-[#003A42]'> ITDOTCOM </span> - yangi avlod distribyutori
          </h1>
          <p className='Header__text text-[#121212]  text-[20px] w-[50%] ml-1 max-[485px]:hidden max-[908px]:text-[15px] max-[935px]:text-center max-[935px]:text-[25px]  max-[1090px]:text-[15px] dark:text-[#f5f5f5]'>
            Klassik va onlayn tarqatish O‘zbekistonda va Markaziy Osiyod
          </p>
          <button className='Header__button  dark:bg-[#f5f5f5] mt-5 ml-1 dark:hover:bg-[#003A42] border-[#003A42] bg-[#003a42] text-[#f5f5f5] hover:bg-[#f5f5f5] hover:text-[#121212] font-bold text-[17px] border-1  dark:border-[#f5f5f5] dark:text-[#121212] hover:scale-105 dark:hover:text-[#f5f5f5] px-6 max-[1090px]:px-4 py-3 duration-300 ease-in rounded-md'>Biz haqimizda batafsil</button>
         </div>
          <div>
            <img className='pt-15 ' src="https://www.limsa.uz/assets/komp-C0wSXX5y.png" alt="Header image" />
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Header;
