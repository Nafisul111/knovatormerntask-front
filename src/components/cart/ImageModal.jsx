import { useState } from "react";
import { ImgURL } from "../../apis/Api";
import ReadMore from "../../utilities/ReadMore";
export const CardWithImg = ({ item, index }) => {
  return (
    <div className="w-full border-2 border-gray-200 p-2 max-w-lg overflow-hidden rounded-lg shadow-lg smd:flex">
      <div className=" min-h-[128px] min-w-[160px] flex justify-center items-center  ">
        <img className="object-cover h-[120px] " src={`${ImgURL}${item?.productImage}`} />
      </div>
      <div className=" px-3.5  p-[4px] pt-[10px]">
        <div className='min-h-[20px] flex justify-between items-center gap-[20px] w-full'>
          <span className="mb-[4px] text-[17px] font-semibold tracking-tight text-gray-800">
            {item?.prod_name}</span>
          <span className="mb-[4px] text-[17px] font-semibold tracking-tight text-gray-800">
            {"₹" + item?.price}</span>
        </div>
        <div className="pt-2 leading-normal text-[12px] text-gray-700 whitespace-normal line-clamp-4">
          <ReadMore text={item?.prod_desc} limit={150} />
        </div>
      </div>
    </div>
  )
}
const ImageModal = ({ item, index }) => {
  const [showModal, setShowModal] = useState(false);
  return (
    <>
      <div
        className="cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <CardWithImg item={item} index={index} />
      </div>
      {showModal ? (
        <>
          <div
            className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
          >
            <div className=" relative w-[90%] my-6 mx-auto max-w-lg">

              <div className=" border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">

                <div className="bg-[#f3f3f3] flex items-start justify-between py-[18px] pl-[30px] px-[25px] border-b border-solid border-blueGray-200 rounded-t">
                  <span className="line-clamp-2 text-xl sm:text-2xl font-semibold ">
                    {item?.prod_name}
                  </span>
                  <h2
                    className=" bg-transparent text-[#383737] mt-[-5px] float-right text-4xl hover:outline-2 cursor-pointer outline-slate-950  font-semibold "
                    onClick={() => setShowModal(false)}
                  >
                    ⨯
                  </h2>
                </div>

                <div className="relative p-6 flex-auto h-[320px] flex justify-center items-center">
                  <img src={`${ImgURL}${item?.productImage}`} className="h-[310px]  object-cover" />
                </div>

                <div className="flex items-center justify-end p-6  border-solid border-blueGray-200 rounded-b">
                  <button
                    className="text-red-500 border bg-[#f3f3f3] font-bold uppercase px-6 py-3 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    type="button"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>

                </div>
              </div>
            </div>
          </div>
          <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </>
  );
}

export default ImageModal