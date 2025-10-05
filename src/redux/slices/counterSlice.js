import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    qty: {},
    bool: false,
    prod_arr: [],
    order_arr: [],
    userId:'',
};

const counterSlice = createSlice({
    name: "cartCounter",
    initialState,
    reducers: {
        IncrementQty: (state, action) => {
            state.qty = action.payload;

        },
        showCounter: (state, action) => {
            state.bool = true
        },
     
        productArr: (state, action) => {
            state.prod_arr = action.payload;
        },
        orderArr: (state, action) => {
            state.order_arr.push(action.payload);
        },
        deleteProd: (state, action) => {
            const prod_del = action.payload
            state.prod_arr = state.prod_arr.filter((product) => product._id !== prod_del)
        },
        quantityEmpty: (state) => {
            state.qty = {}
        },
        productEmpty: (state, action) => {
            state.prod_arr = []
        },
        orderEmpty: (state, action) => { 
            state.order_arr = []
        },
        setUserId:(state,action)=>{ 
            state.userId = action.payload
        }

    }
});
export const {setUserId, IncrementQty, showCounter, productArr, productEmpty, deleteProd, orderArr, orderEmpty, quantityEmpty } = counterSlice.actions;

export default counterSlice.reducer;
