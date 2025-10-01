import React from 'react';

function Contact() {
  return (
    <div className='Contact'>
      <div className='Contact__container bg-[#052c65]'>
        {/* Katta ekranlarda row, kichiklarda column */}
        <nav className='Contact__nav max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center lg:items-start'>
          
          {/* Chap tomon: matnlar */}
          <div className='Contact__left flex-1 p-8 w-full'>
            <h1 className='Contact__title text-4xl font-bold text-white mb-4'>Aloqalar</h1>
            <p className='Contact__text text-lg text-gray-300 mb-8 leading-relaxed'>
              Biz rivojlanishga va zamon bilan hamnafas bo'lishga tayyor bo'lgan har bir kishiga o'zaro manfaatli hamkorlikni taklif qilamiz!
            </p>
            <ul className='Contact__list space-y-6'>
              <li className='Contact__item'>
                <p className='Contact__text font-semibold text-white text-xl'>Tulegenov Bekzod</p>
                <p className='Contact_text text-white'>Hamkorlar bilan aloqalar menejeri</p>
              </li>
              <li className='Contact__item'>
                <p className='Contact__text text-white'>
                  <span className='font-medium'>Email:</span> Bekzod.Tulegenov@itdotcom.uz
                </p>
                <p className='Contact_text text-white mt-1'>
                  <span className='font-medium'>Telefon:</span> +998908301184
                </p>
              </li>
              <li className='Contact__item'>
                <p className='Contact__text font-semibold text-white text-xl'>Ramanov Muxiddin</p>
                <p className='Contact_text text-white'>Hamkorlar bilan aloqalar menejeri</p>
              </li>
              <li className='Contact__item'>
                <p className='Contact__text text-white'>
                  <span className='font-medium'>Email:</span> Muhiddin.Ramanov@itdotcom.uz
                </p>
                <p className='Contact_text text-white mt-1'>
                  <span className='font-medium'>Telefon:</span> +998908301183
                </p>
              </li>
              <button
                type='submit'
                className='mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg'
              >
                Bog'lanish
              </button>
            </ul>
          </div>

          {/* O'ng tomon: rasm */}
          <div className='Contact__right flex-1 w-full p-6 lg:p-8'>
            <img
              src="https://itdotcom.uz/data/uploads/module/block/3/105/6478f69e554bb.jpg"
              alt="Aloqalar"
              className='w-full h-auto rounded-lg shadow-lg object-cover'
            />
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Contact;
