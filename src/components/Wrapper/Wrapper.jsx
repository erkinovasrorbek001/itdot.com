import React,{useState, useEffect} from 'react'
import darklogo from '../../assets/darklogo.webp'
import lightlogo from '../../assets/lightlogo.webp'
import Switch from '../../contents/Switch'
import Part from '../../contents/Part'
import './Wrapper.css'
import { HiBars3BottomRight } from "react-icons/hi2";
import { CgClose } from "react-icons/cg";
import { useTranslation } from 'react-i18next'
import i18n from '../../contents/i18'
function Wrapper() {
  const [showModal, setShowModal] = useState(false);
  const [t] = useTranslation();
  const handlaChange = (event) =>{
   const selectedlenguage = event.target.value;
   i18n.changeLanguage(selectedlenguage)
  }
  const [toggleMenu, setToggleMenu] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') return true;
    if (storedTheme === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
});
useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        root.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    }, [isDarkMode]);
    const logo = isDarkMode ? lightlogo : darklogo; 
  return (
    <div  className='Wrapper  duration-1000 '>
        <div className='Wrapper__container w-full bg-no-repeat bg-cover dark:bg-[#121212] dark:text-white bg-[#fff]   text-black fixed  shadow-md   top-0 left-0 right-0 z-50  '>
            <nav className='Wrapper__nav max-w-[1300px] mx-auto items-center flex justify-between px-3'>
                <div className='logo'>
                    <img className='ml-0' src={logo} alt="" />
                </div>
                <ul className='Wrapper__list flex gap-5  mr-auto pl-2 ml-auto'>
                    <li className='Wrapper__item'>
                       <a className="Wrapper__link dark:text-white max-[780px]:hidden after:bg-black dark:after:bg-white text-[#111139]  text-[20px] duration-300  font-serif" href="#">
                         {t("Bosh sahifa")}
                        </a>
                    </li>
                    <li className='Wrapper__item'>
                       <a className="Wrapper__link dark:text-white max-[905px]:hidden after:bg-black dark:after:bg-white text-[#111139] text-[20px] duration-300  font-serif" href="#">
                        {t("Xizmatlarimiz")}
                        </a>
                    </li>
                    <li className='Wrapper__item'>
                       <a className="Wrapper__link max-[1050px]:hidden dark:text-white after:bg-black dark:after:bg-white text-[#111139] text-[20px] duration-300  font-serif" href="#">
                        {t("Bizning ishlarimiz")}
                        </a>
                    </li>
                    <li className='Wrapper__item'>
                       <a className="Wrapper__link max-[1120px]:hidden dark:text-white after:bg-black dark:after:bg-white text-[#111139] text-[20px] duration-300  font-serif" href="#">
                        {t("Narxlar")}
                        </a>
                    </li>
                </ul>
                <div className='Wrapper__btn max-[435px]:hidden text-black dark:text-white dark:hover:text-white hover:text-black flex items-center gap-3'>
                {  <Switch 
              checked={isDarkMode}
              onChange={(e) => setIsDarkMode(e.target.checked)}
              />}
                <select onChange={handlaChange} name="lng" id="lng" className=' appearance-none px-2 py-2 pr-10 rounded-md border border-gray-300 dark:border-gray-600
           bg-white dark:bg-transparent max-[608px]:hidden text-[#111139]  dark:text-gray-100
           focus:outline-none '>
                  <option value="uzb">Uzbek</option>
                  <option value="rus">Russia</option>
                  <option value="eng">English</option>
                </select>
                 <button onClick={() => setShowModal(true)} className="Wrapper__button max-[908px]:hidden w-full relative overflow-hidden px-4 py-2 font-bold rounded-md hover:border-[#121212] border-2 border-[#121212] dark:border-white bg-white dark:bg-transparent text-[#121212] dark:text-white hover:bg-transparent dark:hover:bg-white hover:text-white dark:hover:text-[#121212] transition-all duration-800 ease-in group whitespace-nowrap">
                <span className="relative z-10">{t("Bog'lanish")}</span>
                <span className="absolute inset-0 bg-[#121212] dark:bg-white rounded-md scale-0 group-hover:scale-100 transition-transform duration-700 origin-center z-0"></span>
              </button>
            <Part isOpen={showModal} onClose={() => setShowModal(false)}/>
                </div>
                {toggleMenu ? <CgClose onClick={() => setToggleMenu(false)} className='text-4xl cursor-pointer max-[435px]:block hidden'/> : <HiBars3BottomRight onClick={() => setToggleMenu(true)} className='text-4xl cursor-pointer max-[435px]:block hidden'/>}
             </nav>
             {toggleMenu && (
  <div className="flex flex-col  gap-4 items-center  right-0 top-16  py-10 mx-auto  bg-white dark:bg-[#121212] text-[#111139] dark:text-white rounded-lg shadow-md ">
    <ul className="Wrapper__list flex flex-col mr-auto ml-auto text-center sm:flex-row gap-5">
      <li className="Wrapper__item">
        <a
          href="#"
          className="Wrapper__link font-serif text-[20px] text-[#111139] dark:text-white duration-300 after:bg-black dark:after:bg-white"
        >
          {t("Bosh sahifa")}
        </a>
      </li>
      <li className="Wrapper__item">
        <a
          href="#"
          className="Wrapper__link font-serif text-[20px] text-[#111139] dark:text-white duration-300 after:bg-black dark:after:bg-white"
        >
          {t("Xizmatlarimiz")}
        </a>
      </li>
      <li className="Wrapper__item">
        <a
          href="#"
          className="Wrapper__link font-serif text-[20px] text-[#111139] dark:text-white duration-300 after:bg-black dark:after:bg-white"
        >
          {t("Bizning ishlarimiz")}
        </a>
      </li>
      <li className="Wrapper__item">
        <a
          href="#"
          className="Wrapper__link font-serif text-[20px] text-[#111139] dark:text-white duration-300 after:bg-black dark:after:bg-white"
        >
          {t("Narxlar")}
        </a>
      </li>
      </ul>
   <div className='mr-auto flex  max-w-[700px] justify-between  ml-auto '>
    <Switch
      checked={isDarkMode}
      onChange={(e) => setIsDarkMode(e.target.checked)}
      size="lg"
   
    />
  <select id="lng" name="lng" className=' appearance-none px-2 py-2 pr-10 rounded-md border border-gray-300 dark:border-gray-600
           bg-white dark:bg-[#111139] text-[#111139]  dark:text-gray-100
           focus:outline-none '>
    <option value="Uzb">Uzbek</option>
    <option value="Rus">Russian</option>
    <option value="Eng">English</option>
  </select>
</div>
    <button className='max-[700px]:hidden   max-[435px]:block relative overflow-hidden px-3 py-2 text-[20px] font-bold rounded-lg mr-3 border-2 border-[#111139] dark:border-white bg-white dark:bg-[#111139] text-[#111139] dark:text-white hover:bg-[#111139] dark:hover:bg-white hover:text-white dark:hover:text-[#111139] transition-all duration-1000 group'>
      <span className='relative z-10'>{<Part/>} boglanish</span>
      <span className='absolute inset-0 bg-[#111139] dark:bg-white rounded-xl scale-0 group-hover:scale-100 transition-transform duration-1000 origin-center z-0'></span>
    </button>
  </div>
)}
        </div>
    </div>
  )
}

export default Wrapper