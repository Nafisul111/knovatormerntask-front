import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    userAddress: {
        fname: '',
        phone: '',
        lname: '',
        address: '',
     },
    userAddressArr: []
}

const userAddressSlice = createSlice({
    name: "userAddressSlice",
    initialState,
    reducers: {
        setUserAddress: (state, action) => {
            state.userAddress = action.payload
        },
        setUserAddressArr: (state, action) => {
            state.userAddressArr.push(action.payload)
        },
    }
})
export const { setUserAddress, setUserAddressArr } = userAddressSlice.actions
export default userAddressSlice.reducer
 