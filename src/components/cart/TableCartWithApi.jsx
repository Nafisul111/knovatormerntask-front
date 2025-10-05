import { useContext, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteProd, orderArr, productArr, productEmpty, quantityEmpty } from '../../redux/slices/counterSlice';
import ImageModal from './ImageModal';
import { productOrderApi } from '../../apis/Api';
import Swal from 'sweetalert2'
import NoteContext from '../../context/NoteContext';

const TableCart = () => {
  const come_prod = useSelector((state) => state.cartCounter);
  const localUser = localStorage.getItem("userAddress")
  const parseUser = JSON.parse(localUser);

  const userId = parseUser?._id;
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const dispatch = useDispatch();
  const { handleNavigate } = useContext(NoteContext)
  const handleIncrement = (itemId) => {
    const updatedProdArr = come_prod?.prod_arr.map(item => {
      if (item._id === itemId) {
        return {
          ...item,
          qty: (item.qty || 0) + 1
        };
      }
      return item;
    });
    dispatch(productArr(updatedProdArr));
  }

  const handleDecrement = (itemId) => {
    const updatedProdArr = come_prod.prod_arr.map(item => {
      if (item._id === itemId && item.qty > 0) {
        return {
          ...item,
          qty: item.qty - 1
        };
      }
      return item;
    }).filter(item => item.qty > 0);
    dispatch(productArr(updatedProdArr));
  }
  const handleDelProd = (product) => {
    dispatch(deleteProd(product?._id));
  }

  const paginate = (pageNumber) => {
    if (pageNumber === "prev") {
      setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
    } else if (pageNumber === "next") {
      setCurrentPage((prevPage) => Math.min(prevPage + 1, Math.ceil(come_prod.prod_arr.length / itemsPerPage)));
    } else {
      setCurrentPage(pageNumber);
    }
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = come_prod?.prod_arr.slice(indexOfFirstItem, indexOfLastItem);

  let send_order = {
    raw_data: come_prod?.prod_arr.map((item) => {
      return { ...item }
    }),

  }

  const prodAuthId = {
    userId,
    order_auth: come_prod?.prod_arr.map((item) => {
      return { prodId: item._id, qty: item.qty, price: item.price }
    }),
  }
  const handleOrder = () => {
    if (!prodAuthId.userId) {
      return Swal.fire({
        title: "Please fill delivery address",
        icon: "warning",
      }).then(() => handleNavigate('/user_address'));
    }

    return productOrderApi(prodAuthId).then((resp) => {
      dispatch(orderArr(send_order));
      handleNavigate('/orders')
      dispatch(productEmpty())
      dispatch(quantityEmpty())
      Swal.fire({
        position: "top-center",
        icon: "success",
        title: resp.message || "Your order has been placed",
        showConfirmButton: false,
        timer: 1500
      })
    }).catch((error) => {
      if (error && error.response.data.status === 3) {
        return Swal.fire({
          title: error.response.data.message || "Please fill your address",
          icon: "warning",
        }).then(() => handleNavigate('/user_address'))
      }
      throw error;

    })

  }

  const handleProductPrice = () => {
    return come_prod.prod_arr.reduce((total, product) =>
      total + (product.price * (product.qty || 1)), 0).toFixed(2)

  }
  return (
    <>
      <div className='flex justify-between items-center '>
        <p className='text-[20px] text-[#000] m-2 xxs:ml-4 '>Total Product: ( <span className='text-[20px] text-[#000] font-semibold'>{come_prod?.prod_arr?.length}</span> ) </p>
        {come_prod?.prod_arr.length > 0 && <button className=' bg-[#014907] text-[#fff] text-[14px] py-2.5 px-4 m-2 xxs:mr-4 '
          onClick={() => {
            handleOrder()
          }}>
          Place Order
        </button>}
      </div>
      <div className="w-[99%] mx-auto ">
        <div className="overflow-x-auto ">
          <table className="min-w-full divide-y divide-gray-200 ">
            <thead className="bg-gray-50 relative top-[0px] -z-[100]">
              <tr>
                <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider w-[5%] text-center">ID</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-[40%]">Name</th>
                <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider w-[30%] text-center">Qty</th>
                <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider text-center">Price</th>
                <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider text-center">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {come_prod?.prod_arr && come_prod.prod_arr.length > 0 && currentItems.map((item, index) => (
                <tr key={index}>
                  <td className="px-6 py-2.5 whitespace-nowrap">{index + 1}.</td>
                  <td className="px-6 py-2.5 whitespace-nowrap w-[40%]" >
                    <ImageModal item={item} index={index} />
                  </td>
                  <td className="px-6 whitespace-nowrap">
                    <div className='flex justify-center items-center h-[30px]'>
                      <button className='cursor-pointer text-[26px] border px-2 text-red-700 h-[30px] flex justify-center items-center'
                        onClick={() => handleDecrement(item._id)}
                      >-</button>
                      <div className='mx-[6px] h-[30px] flex justify-center items-center min-w-[20px]'>{item.qty}</div>
                      {/* <div className='mx-[6px] h-[30px] flex justify-center items-center min-w-[20px]'>{counts[item?.id] || 1}</div> */}
                      <button className='text-[26px] border text-green-700 px-2 h-[30px] flex justify-center items-center'
                        onClick={() => handleIncrement(item._id)}
                      >+</button>
                    </div>
                  </td>
                  <td className="px-6 py-2.5 whitespace-nowrap w-[40%]" >
                    <div className='flex justify-center items-center gap-[8px]'>
                      <span className='text-[16px] font-semibold text-[#800800] pt-2'>
                        {"₹" + (item.price * (item.qty || 1)).toFixed(2)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-2.5 whitespace-nowrap ">
                    <div className='flex justify-center items-center gap-[8px]'>
                      <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-[6px] px-[12px] rounded  text-[12px]"
                        onClick={() => handleDelProd(item)}
                      >Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {come_prod?.prod_arr.length > 0 && <div className='absolute right-[10px] min-w-[300px]  h-[80px] '>
            <div className='mt-2 lg:mt-auto  flex justify-center gap-4 items-center px-2 bg-[#f3f3f3]'>
              <h2 className='text-[15px] font-medium text-[#000080] p-1'>Total Amount: <span className='text-[18px] font-bold text-[#800800] pt-2'>
                {"₹" + handleProductPrice()}
              </span> </h2>
            </div>
          </div>}
        </div>
      </div>
      {come_prod?.prod_arr.length > 4 && <div className="py-2 w-[90%] mx-auto fixed right-[90px] bottom-[8px] z-[200] ">
        <nav className="block float-right">
          <ul className="flex pl-0 rounded list-none flex-wrap">
            <li>
              <button
                className="first:ml-0 text-xs font-semibold flex w-8 h-8 mx-1 p-0 rounded-full items-center justify-center leading-tight relative border border-solid border-pink-500 bg-white text-pink-500"
                onClick={() => paginate("prev")}
                disabled={currentPage === 1}
              >
                {"<"}
              </button>
            </li>
            {[...Array(Math.ceil(come_prod.prod_arr.length / itemsPerPage)).keys()].map(number => (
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
                disabled={currentPage === Math.ceil(come_prod.prod_arr.length / itemsPerPage)}
              >
                {">"}
              </button>
            </li>
          </ul>
        </nav>
      </div>}


    </>
  );
};

export default TableCart;
