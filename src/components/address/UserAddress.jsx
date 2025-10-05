import { useContext, useState } from "react";
import { AlertToast } from "../../utilities/SweetToast";
import { createUserDetailsApi } from "../../apis/Api";
import { useDispatch, useSelector } from "react-redux";
import { setUserAddress, setUserAddressArr } from "../../redux/slices/userAddressSlice";
import NoteContext from "../../context/NoteContext";


const UserAddress = () => {
    const userAddress = useSelector((state) => state.userAddressSlice.userAddress)
    const dispatch = useDispatch()
    const { handleNavigate } = useContext(NoteContext)
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        dispatch(setUserAddress({ ...userAddress, [name]: value }))

    };

    const alert_toast = {
        position: "top-end",
        success: "success",
        title: "User Address Saved successfully "
    }

    const validate = () => {
        const newErrors = {};

        if (!userAddress.fname.trim()) newErrors.fname = "First name is required";
        if (!userAddress.lname.trim()) newErrors.lname = "Last name is required";
        if (!userAddress.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^[6-9]\d{9}$/.test(userAddress.phone)) {
            newErrors.phone = "Enter a valid 10-digit phone number";
        }
        if (!userAddress.address.trim()) newErrors.address = "Address is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            createUserDetailsApi(userAddress).then((resp) => {
                dispatch(setUserAddressArr(resp.user))
                localStorage.setItem("userAddress", JSON.stringify(resp.user));
                AlertToast({ ...alert_toast })
            }).catch((err) => {
                return err;
            });


            handleNavigate("/cart")
            dispatch(setUserAddress({
                fname: "",
                lname: "",
                phone: "",
                address: "",
            }));
            setErrors({});
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
            >
                <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
                    Delivery Address
                </h2>

                {/* First Name */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1">
                        First Name
                    </label>
                    <input
                        type="text"
                        name="fname"
                        value={userAddress.fname}
                        onChange={handleChange}
                        className={`w-full border ${errors.fname ? "border-red-500" : "border-gray-300"
                            } rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {errors.fname && (
                        <p className="text-red-500 text-sm mt-1">{errors.fname}</p>
                    )}
                </div>

                {/* Last Name */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1">
                        Last Name
                    </label>
                    <input
                        type="text"
                        name="lname"
                        value={userAddress.lname}
                        onChange={handleChange}
                        className={`w-full border ${errors.lname ? "border-red-500" : "border-gray-300"
                            } rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {errors.lname && (
                        <p className="text-red-500 text-sm mt-1">{errors.lname}</p>
                    )}
                </div>

                {/* Phone */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1">Phone</label>
                    <input
                        type="text"
                        name="phone"
                        value={userAddress.phone}
                        onChange={handleChange}
                        className={`w-full border ${errors.phone ? "border-red-500" : "border-gray-300"
                            } rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                </div>

                {/* Address */}
                <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-1">
                        Address
                    </label>
                    <textarea
                        name="address"
                        rows="3"
                        value={userAddress.address}
                        onChange={handleChange}
                        className={`w-full border ${errors.address ? "border-red-500" : "border-gray-300"
                            } rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {errors.address && (
                        <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default UserAddress;
