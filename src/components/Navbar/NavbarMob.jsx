import { useState } from 'react';
import navicon from '../../Assets/Images/navicon.png';
import close from '../../Assets/Images/close.png';
import { useMediaQuery } from '@mui/material';
import { img_arr, links_arr, logo_arr } from './NavLink_arr';
import { Link } from 'react-router-dom';
const NavbarMob = () => {
  let nav_text = `font-[600] text-[14px] leading-[16.52px] text-[#000]
   inter text-black py-[12px] px-[10px] rounded-md block`
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const matches_920 = useMediaQuery(`(min-width:920px)`) 
  let cont_color = `font-[500] text-[12px] leading-[14.52px] text-[#000] inter`
  const toggleMenu = () => {
    setMobileMenuOpen(true);
  };


  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  let text_style = ` 
  xs:text-[22px] leading-[26.4px] 
 text-[26px] leading-[31.2px]
 font-[600] inter text-[#3d0c02]` 
  const localUser = localStorage.getItem("userAddress") ? JSON.parse(localStorage.getItem("userAddress")) : "";

  return (
    <div className='min-w-[320px] sticky top-0 z-50 bg-[#fff]'>
      <div className="h-[79.92px]  sx:h-[60px] w-full flex justify-between items-center">
        <div className='flex justify-between items-center w-full px-[16px]'>

          <div className='flex items-center gap-2.5 cursor-pointer'> 
            <div className='flex flex-col '>
              <span className='font-bold text-[22px]  xxs:leading-[21.2px] leading-[25.34px] text-[#1B353D]'>Shop Cart</span>
            </div>
          </div>

          <button
            className=" text-black w-[30px] h-[30px] sx:w-[28px] sx:h-[28px] p-1 flex justify-center items-center mr-2"
            onClick={toggleMenu}
            style={{ boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px" }}>
            <img src={navicon} alt="" />
          </button>

        </div>
 
      </div>

      {isMobileMenuOpen && (

        <div className='relative w-full'>

          <div className="z-50 fixed top-0 left-0 h-[100vh] w-full  bg-[#FFFFFF]  transform transition-transform duration-300 ease-in-out">

            <div className=' flex justify-between items-center w-full border-b  px-[12px] py-[17px]'>


              <div className='flex items-center gap-2.5 cursor-pointer w-full'> 
                <div className='flex flex-col '>
                  <span className='font-bold text-[22px] xxs:text-[18px] xxs:leading-[21.2px] leading-[25.34px] text-[#1B353D]'>Shop Cart</span>
                 </div>
              </div>
              <div className='flex justify-center cursor-pointer  w-[25px] h-[25px] items-center' onClick={closeMenu}>
                <img src={close} alt="" />
              </div>
            </div>

            <div className='h-[100vh] overflow-y-auto relative w-full '>
              <div className="flex justify-center flex-col py-[5px] w-full ">
                {links_arr.length > 0 && links_arr.map((el, index) => (
                  <div key={index} className='border-b px-[4px]'>
                    <Link className={nav_text} to={el.link} onClick={closeMenu}>
                      {el.label}</Link>
                  </div>
                ))}
              </div>

              <div className='flex items-center h-[35%] w-full'>
                <div className=' flex flex-col justify-center items-center w-full'>

                  <p className={`${text_style}`}>We are available on.</p>
                  <div className=' h-[80px] flex justify-center items-center gap-4 w-full'>

                    <div className=' max-w-[120px] '>

                      <img src={logo_arr[0]} className='object-cover' alt="" />
                    </div>
                    <div className=' max-w-[120px]'>
                      <img src={logo_arr[1]} className='object-cover' alt="" />

                    </div>
                  </div>

                </div>
              </div>


            </div>

            <div className={`
      xxl:bottom-[1px] smd:bottom-[33px]
      px-[10px] border-t absolute bottom-[33px]  flex justify-between
      items-center w-full h-[30px]  bg-[#FFFFFF]`}>

              {!matches_920 && <div className={`${cont_color} md:hidden smd:block`}>
                <p>SOCIAL LINKS:</p>
              </div>}


              <div className='flex items-center justify-center gap-4'>

                <div className='h-[20px] w-[20px] flex justify-center items-center'>
                  <img src={img_arr[2]} alt="" />
                </div>
                <div className='h-[20px] w-[20px] flex justify-center items-center'>
                  <img src={img_arr[3]} alt="" />
                </div>
                <div className='h-[20px] w-[20px] flex justify-center items-center'>
                  <img src={img_arr[4]} alt="" />
                </div>
              </div>



            </div>

            <div className=' border absolute bottom-[1px] w-full   bg-[#FFFFFF]'>

              <div className='flex justify-between px-[10px] items-center gap-[12px] w-full h-[32px]'>
                <div className='flex justify-between items-center gap-3 xs:gap-1'>
                  <div className='h-[20px] w-[20px] flex justify-center items-center'>
                    <img src={img_arr[0]} alt="" />
                  </div>
                  <div className={`${cont_color}`}>
                    <p>{"+91-"}{localUser.phone}</p>
                  </div>
                </div>


                <div className='flex justify-between items-center gap-3 xs:gap-1'>
                  <div className='h-[20px] w-[20px] flex justify-center items-center'>
                    <img src={img_arr[1]} alt="" />
                  </div>
                  <div className={`${cont_color}`}>
                    <p>enquiry@shopcart.com</p>
                  </div>
                </div>
              </div>


            </div>


          </div>
        </div>
      )}
    </div>
  );
};

export default NavbarMob;