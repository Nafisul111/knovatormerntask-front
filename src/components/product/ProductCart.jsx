import { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { productArr, productEmpty } from '../../redux/slices/counterSlice';
import { AlertToast } from '../../utilities/SweetToast';
import { ImgURL, getProductApi } from '../../apis/Api';
import ReadMore from '../../utilities/ReadMore';
import NoteContext from '../../context/NoteContext';

const ProductCart = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const dispatch = useDispatch();
  const cart = useSelector((state) => state?.cartCounter?.prod_arr);
  const [explore_pic_arr, setExplorePicArr] = useState([])

  const alert_toast = {
    position: "top-end",
    success: "success",
    title: "Your product has been saved"
  }

  const handleAddProduct = (item) => {
    if (!cart || typeof cart !== 'object' || !Symbol.iterator in Object(cart)) {
      dispatch(productArr([]));
    }

    const same_product = Array.isArray(cart) && cart.find(product => product._id === item._id);
    if (same_product) {
      AlertToast({ ...alert_toast, title: "Product already saved " });
    } else {
      dispatch(productArr([...cart, item]));
      AlertToast(alert_toast);
    }
  }



  // Calculate the index of the first and last item to display
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = explore_pic_arr && explore_pic_arr.slice(indexOfFirstItem, indexOfLastItem);


  const paginate = (pageNumber) => {
    if (pageNumber === "prev") {
      setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
    } else if (pageNumber === "next") {
      setCurrentPage((prevPage) => Math.min(prevPage + 1, Math.ceil(explore_pic_arr?.length / itemsPerPage)));
    } else {
      setCurrentPage(pageNumber);
    }
  };

  const { handleNavigate } = useContext(NoteContext)
  const addProductNavi = () => {
    handleNavigate('/add_product')
  }


  const handleGetProdApi = () => {
    getProductApi().then((resp) => {
     setExplorePicArr(resp.allProd)
    }).catch((err) => {
    throw err;
    })
  }

  useEffect(() => {
    handleGetProdApi()
  }, [])
 

  return (
    <>
      {cart?.length > 0 && <div className='flex justify-between items-center px-9 py-2'>

        <button className=' bg-[#800800] text-[#fff] text-[14px] py-2.5 px-4' onClick={() => {
          dispatch(productEmpty())
        }}>
          Remove
        </button>
        <button className='bg-[#000080] text-[#fff] text-[14px] py-2.5 px-4' onClick={() => {
          addProductNavi()
        }}>
          Add Product
        </button>
      </div>}
      <div className=' bg-[#F7F8FD] sx:p-[20px] xxs:p-[0px] xxs:pt-[8px] xxs:w-full mx-auto xl:min-h-screen'>
        <div className=' md:px-[8px] flex flex-wrap'>
          {currentItems?.map((item, index) => (
            <div className='xl:w-1/4 px-[12px] xxs:w-full sx:w-1/2 smd:w-1/3 ' key={index}>
              <div
                className={`border border-[#E8E8E8] rounded-t-[20px]  
                flex flex-col justify-center items-center mb-4`}
                onClick={() => { handleAddProduct(item) }}
              >
                <div className=' h-[300px] w-full flex justify-center items-center cursor-pointer '>
                  <img className='h-[300px] object-cover rounded-t-[20px]' src={`${ImgURL}${item.productImage}`} alt={`Image ${index + 1}`} />
                </div>
                <div className='w-full min-h-[180px] flex p-6 bg-[#FFFFFF]  '>
                  <div className={`flex flex-col justify-between sm:justify-center`}>
                    <div className={` min-h-[40px] flex justify-between items-start gap-2 w-full`}>
                      <span className={`inter font-[700] text-[18px] leading-[21.78px] text-[#313131] `}>{item.prod_name}</span>
                      <span className={`inter font-[700] text-[18px] leading-[21.78px] text-[#313131] `}> {"₹" + item.price}</span>
                    </div>
                   <div className={` inter font-[400] text-[13px] leading-[14.52px] text-[#8B8B8B] mt-[4px]`}>
                      <ReadMore text={item.prod_desc} limit={160} />
                    </div>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {explore_pic_arr?.length > itemsPerPage && <div className=" py-2 w-[90%]  mx-auto fixed right-[90px] bottom-[10px] z-[2]">
        <div className="block  float-right">
          <ul className="flex pl-0 rounded list-none flex-wrap">
            <li>
              <button
                className="first:ml-0 text-xs font-semibold flex w-8 h-8 mx-1 p-0 rounded-full items-center justify-center leading-tight relative border border-solid border-pink-500 bg-white text-pink-500"
                onClick={() => paginate("prev")}
                disabled={currentPage == 1}
              >
                {"<"}
              </button>
            </li>
            {[...Array(Math.ceil(explore_pic_arr?.length / itemsPerPage)).keys()]?.map(number => (
              <li key={number}>
                <button
                  className={`text-xs font-semibold flex w-8 h-8 mx-1 p-0 rounded-full items-center justify-center leading-tight relative border border-solid border-pink-500 bg-white text-pink-500 ${currentPage === number + 1 ? 'bg-pink-500 text-[#000]' : ''
                    }`}
                  onClick={() => paginate(number + 1)}
                >
                  {number + 1}
                </button>
              </li>
            ))}
            <li>
              <button
                className="first:ml-0 text-xs font-semibold flex w-8 h-8 mx-1 p-0 rounded-full items-center justify-center leading-tight relative border border-solid border-pink-500 bg-white text-pink-500"
                onClick={() => paginate("next")}
                disabled={currentPage === Math.ceil(explore_pic_arr?.length / itemsPerPage)}
              >
                {">"}
              </button>
            </li>
          </ul>
        </div>
      </div>}
    </>
  );
}

export default ProductCart;
