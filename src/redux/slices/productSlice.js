import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: {
    prod_name: "",
    prod_desc: "",
    price: "",
    productImage: "",
  },
  imagePreview: "",
  addProductArr: [],
};
const productSlice = createSlice({
   name: "addProduct",
   initialState,
   reducers: {
      setProduct: (state, action) => { 
         state.product = action.payload;
      },
      setImagePreview: (state, action) => {
         state.imagePreview = action.payload
      },
      setAddProductArr: (state, action) => {
         state.addProductArr.push(action.payload)
      }
   }
})
export const { setProduct, setImagePreview,setAddProductArr } = productSlice.actions
export default productSlice.reducer;