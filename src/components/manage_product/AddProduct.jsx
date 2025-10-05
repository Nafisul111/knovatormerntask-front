
import { useDispatch, useSelector } from 'react-redux';
import { setImagePreview, setProduct } from '../../redux/slices/productSlice';
import { addProductApi } from '../../apis/Api';
import { AlertToast } from '../../utilities/SweetToast';
import NoteContext from '../../context/NoteContext';
import { useContext } from 'react';

const AddProductForm = () => {
    const product = useSelector((state) => state.productSlice.product)
    const imagePreview = useSelector((state) => state.productSlice.imagePreview)
    const { handleNavigate } = useContext(NoteContext)
    const dispatch = useDispatch();
    const handleProductChange = (event) => {
        const { name, type } = event.target;

        if (type === "file") {
            const file = event.target.files?.[0];
            if (!file) {
                console.warn("No file selected or file input cleared.");
                return;
            }

            const reader = new FileReader();

            reader.onload = () => {
                const dataURL = reader.result;
                dispatch(setImagePreview(dataURL));
                dispatch(setProduct({
                    ...product,
                    [name]: dataURL
                }));
            };

            reader.onerror = (error) => {
                console.error("Error reading file:", error);
            };

            reader.readAsDataURL(file);
        } else {
            const value = event.target.value;
            dispatch(setProduct({
                ...product,
                [name]: value
            }));
        }
    };

    const alert_toast = {
        position: "top-end",
        success: "success",

    }

    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(setProduct({
            prod_name: '',
            prod_desc: '',
            price: '',
            productImage: ''
        }))

        dispatch(setImagePreview(''))

        if (product) {
            return addProductApi(product).then((resp) => {

                if (resp.status == 1) {
                    AlertToast({ ...alert_toast, title: resp.message || "Product Added successfully " })
                    handleNavigate('/')
                }
            }).catch((err) => {
                throw err

            })
        }

    }


    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <form onSubmit={handleSubmit} className="bg-[#fff] p-8 rounded-lg w-96 mx-auto">
                <h3 className="text-[22px] mb-4 font-semibold">{'Add Product'}</h3>

                <label className="block text-gray-700 font-medium mb-1" htmlFor="productName">Product Name:</label>
                <input
                    type="text"
                    id="productName"
                    value={product.prod_name}
                    onChange={handleProductChange}
                    name='prod_name'
                    required
                    className="border-gray-300 focus:outline-none focus:ring-2 w-full px-4 py-2 mb-4 border rounded-lg"
                />

                <label className="block text-gray-700 font-medium mb-1" htmlFor="productPrice">Product Price:</label>
                <input
                    type="Number"
                    id="productPrice"
                    value={product.price >= 0 ? product.price : ''}
                    onChange={handleProductChange}
                    name='price'
                    required
                    className="border-gray-300 focus:outline-none focus:ring-2 w-full px-4 py-2 mb-4 border rounded-lg no-spinners"
                />

                <label className="block text-gray-700 font-medium mb-1" htmlFor="prod_desc">Product Description:</label>
                <input
                    type="text"
                    id="prod_desc"
                    name='prod_desc'
                    value={product.prod_desc}
                    onChange={handleProductChange}
                    required
                    className="border-gray-300 focus:outline-none focus:ring-2 w-full px-4 py-2 mb-4 border rounded-lg"
                />

                <div className='flex justify-between'>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1" htmlFor="productImage">Product Image:</label>
                        <input
                            type="file"
                            id="productImage"
                            name='productImage'
                            onChange={handleProductChange}
                            className="mb-2 w-[100px]"
                            required
                        />
                    </div>

                    {imagePreview && <div className='w-[100px]  border-2 border-[#000]'>
                        <div className='flex justify-center items-center h-[80px] w-full'>
                            <img src={imagePreview} className='object-cover object-center h-full' alt="" />
                        </div>
                    </div>}
                </div>

                <button type="submit" className="bg-purple-600 text-white py-2 my-2 px-4 hover:bg-purple-700 rounded font-semibold  transition duration-200">
                    {'Add Product'}
                </button>
            </form>


        </div>

    );
};

export default AddProductForm;
