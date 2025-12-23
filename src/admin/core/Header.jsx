import { Link, Links } from "react-router-dom";

export default function Header() {
  return (
    <div className="bg-blue-300 p-3 fixed top-0 left-0 w-full z-50">
      <div className="max-w-[85rem] mx-auto p-3">
        <div className="flex justify-between items-center">
          <div className="bg-white rounded-2xl w-60 text-center flex items-center px-2">
            <i className="fi fi-br-search mx-2"></i>
            <input type="text" placeholder="search the product" className="outline-none w-full p-3" />
          </div>
          <Link to="/">
            <h1 className="hover:text-white text-xl">
              <i className="fi fi-rs-house-chimney"></i> Home
            </h1>
          </Link>
          

          <Link to="/product">
            <h1 className="hover:text-white text-xl">
              <i className="fi fi-rs-box-open"></i> Our product
            </h1>
          </Link>


          <h1 className="hover:text-white text-xl">
            <i className="fi fi-rr-order-history"></i> Orders
          </h1>

          <Link to="/contact">
            <h1 className="hover:text-white text-xl">
              <i className="fi fi-ss-customer-service"></i> Contact
            </h1>
          </Link>
          <h1 className="hover:text-white text-xl">
            <i className="fi fi-ss-shopping-cart-add"></i>
          </h1>

          <Link to="/login"> <button className="rounded-2xl bg-blue-500 text-white px-10 py-2">signin</button></Link>
        </div>
      </div>
    </div>
  );
}