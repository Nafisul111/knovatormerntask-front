
import { useDispatch, useSelector } from 'react-redux';
import { orderEmpty } from '../../redux/slices/counterSlice';
import { ImgURL } from '../../apis/Api';
import { AlertToast } from '../../utilities/SweetToast';

const OrderTable = () => {
    const dispatch = useDispatch()
    const orders = useSelector((state) => state?.cartCounter?.order_arr);


    const totalOrderAmount = (order) => {
        return order.raw_data.reduce((total, product) => {
            return total + (product.price * (product.qty));
        }, 0);
    };

    const handleRemoveOrder = () => {
        dispatch(orderEmpty())
        AlertToast({ position: "top-end", success: "success", title: "Removed order history" })
    }

    return (
        <>
            {orders && orders.length > 0 && <button className='z-10 fixed bg-[#800800] top-[75px] sm:top-[70px] left-[2%]  text-[#fff] text-[14px] py-2.5 px-4 ml-10' onClick={handleRemoveOrder}>
                Clear Order
            </button>}
            <div className="w-[99%] mx-auto relative z-[2]">

                {orders && orders.length > 0 ? orders.map((order, index) => (
                    <div className=" w-full" key={index}>
                        <h2 className=' my-4 p-1 text-[#008b00] bg-[#000] text-center w-full'>Order {index + 1}</h2>
                        <div className='overflow-x-auto '>
                        <table className=" min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50 sticky top-0 z-10">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider w-[5%] text-center">ID</th>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider w-[30%] text-left whitespace-nowrap">Product Image</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-[20%] whitespace-nowrap">Product Name</th>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider w-[10%] text-left">Price</th>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider w-[10%] text-left">Qty</th>

                                    <th scope="col" className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider w-[10%] text-left whitespace-nowrap">Total Price</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200 ">
                                {order.raw_data.map((product, i) => (
                                    <tr key={i}>
                                        <td className='w-[10%] text-center'>{i + 1}</td>
                                        <td className="px-6 py-4 whitespace-nowrap xxs:w-[100%] xl:w-[40%] h-[120px] flex justify-center items-center">
                                            <div className='w-[100%] h-[120px] flex justify-center items-center'>
                                                <img
                                                    src={`${ImgURL}${product?.productImage} `}
                                                    alt={product.scholar_award}
                                                    className='h-[100px]  object-cover' />
                                            </div>
                                        </td>
                                        <td className='w-[20%] px-6'>{product.prod_name}</td>
                                        <td className='w-[10%] px-4'>{"₹" + product.price}</td>
                                        <td className='w-[10%] px-7'>{product.qty && product.qty}</td>
                                        <td className='w-[10%] px-7'>{"₹" + (product.price * (product.qty || 1).toFixed(2))}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                       </div>
                        <div className='absolute right-[10px] min-w-[300px]  h-[80px] '>
                            <div className='mt-4 sm:mt-0 flex justify-center gap-4 items-center px-2 bg-[#f3f3f3]'>
                                <h2 className='text-[15px] font-medium text-[#000080] p-1'>Total Amount: <span className='text-[18px] font-bold text-[#800800] pt-2'>
                                    {"₹" + "" + (totalOrderAmount(order).toFixed(2))}
                                </span> </h2>
                            </div>
                        </div>
                    </div>
                )) : <>

                    <div className=' h-[75vh] flex justify-center items-center text-[24px]'>
                        <span className='text-[#800800]'>Order Not Found</span>
                    </div>

                </>}


            </div>


        </>
    )
}

export default OrderTable
