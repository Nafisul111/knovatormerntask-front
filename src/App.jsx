
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Product from "./components/product";
import Cart from "./components/cart";
import OrderTable from "./components/order/OrderTable"; 
import AddProduct from "./components/manage_product/AddProduct";
import UserAddress from "./components/address/UserAddress";
import { NoteProvider } from "./context/NoteContext";


function App() {
  return (
    <BrowserRouter>
    <NoteProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Product />}></Route>
          <Route path="/cart" element={<Cart />}></Route>
          <Route path="/orders" element={<OrderTable />}></Route>
          <Route path="/add_product" element={<AddProduct/>}></Route>
          <Route path="/user_address" element={<UserAddress />}></Route>

        </Routes>
    </NoteProvider>
      </BrowserRouter>

  );
}

export default App;
