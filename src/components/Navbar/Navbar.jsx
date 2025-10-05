import { useState } from 'react';
import { Link, useLocation} from 'react-router-dom';
import user_icon from '../../Assets/Images/profile-user.png';
import { links_arr } from '../Navbar/NavLink_arr'
import { useSelector } from 'react-redux'; 
import NavbarMob from './NavbarMob';
import { useMediaQuery } from '@mui/material';

const Navbar = () => {
    const [openUser, setOpenUser] = useState(false); 
    const [isColor, setIsColor] = useState(0);
    const matches_720 = useMediaQuery(`(min-width:720px)`)
    const cart_count = useSelector((state) => state.cartCounter);
    const location = useLocation();
    const index_elem = cart_count?.prod_arr.length > 0 && cart_count.prod_arr.map((item, index) => item);
    const sumOfIndexes = index_elem && index_elem.length > 0 ? index_elem.reduce((acc, curr) => acc + 1, 0) : '';

    const handleUserHover = () => {
        setOpenUser(true);
    };

    const handleUserLeave = () => {
        setOpenUser(false);
    };

   const handleColorChange = (index) => {
        setIsColor(index);
    }

    const localUser = localStorage.getItem("userAddress") ? JSON.parse(localStorage.getItem("userAddress")) : "";
 
    return (
        <>
            {matches_720 && <div className='sticky top-0 bg-[#FFF] border-b border-gray-300 z-[1500]'>
                <div className="w-[95%] mx-auto  h-[60px] flex justify-between items-center">
                    <div className="w-full flex items-center justify-between z-[100]">
                        <div className="brand text-lg font-bold flex items-center w-[50%]">Shop App</div>
                        <div className={`flex justify-end items-center w-[50%] gap-5 `}>
                            <div>
                       <ul className="nav-links flex justify-end items-center gap-6 whitespace-nowrap">
                                    {links_arr.map((el, index) => (
                                        <li key={index}>
                                            <Link
                                                to={el.link}
                                                className={`pb-4 font-medium ${location.pathname === el.link
                                                    ? "border-b-[4px] font-semibold border-red-600"
                                                        : "text-black"
                                                    }`}
                                            >
                                                {el.label === "Cart" ? (
                                                    <span>
                                                        Cart{" "}
                                                        <sup className="text-red-600 font-semibold text-[15px]">
                                                            {sumOfIndexes}
                                                        </sup>
                                                    </span>
                                                ) : (
                                                    el.label
                                                )}
                                            </Link>
                                        </li>
                                    ))}
                                    <li className='text-green-600 font-bold cursor-pointer'>{localUser.fname}</li>
                                </ul>
                            </div>
                            <div
                                className={`relative w-[35px] h-[50px] flex justify-center items-center `}
                                onMouseEnter={handleUserHover}
                                onMouseLeave={handleUserLeave}
                            >

                                <div
                                    className={`relative cursor-pointer hover:border border-[#dbdbdf] rounded-[50%] w-[35px] h-[35px] flex justify-center items-center `}
                                >
                                    <div className="w-[30px] h-[30px] flex justify-center items-center" >
                                        <img src={user_icon} alt="" />
                                    </div>


                                    {openUser && (
                                        <div className="absolute top-[40px] border-2 z-[500] right-0" >
                                            <ul className={`w-[180px]  bg-[#FFFFFF]`}>
                                                <li className="py-[10px]  px-3 text-center border-b border-b-[#cac9c9]">{localUser.fname}</li>
                                                <li className="py-[10px] px-3 cursor-pointer" > <Link to={"/user_address"}> Add Address</Link> </li>
                                                <li className="pb-[10px] px-3 border-b border-b-[#cac9c9] cursor-pointer" >Log out</li>

                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>}


            {!matches_720 && <NavbarMob />}

        </>
    );
};

export default Navbar;
