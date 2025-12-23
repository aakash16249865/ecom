import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom';


export default function Home() {
  const products = [
    {
      image: "/apple-iphone-13-pro-graphite.webp",
      price: "$1000",
      product_name: "iphone",
      description: "iphone 13 pro is very good.",
      category: "mobiles"
    },
    {
      image: "/71CXhVhpM0L.jpg",
      price: "$1000",
      product_name: "samsung",
      description: "samsung 25 ultra is very good.",
      category: "mobiles"
    },
     {
      image: "public/Nothing2-Phone-2a-2.png",
      price: "$900",
      product_name: "Nothing",
      description: "Nothing phone 2a is very good.",
      category: "mobiles"
    },
  ]
  return (
    <>
      <section>
        <div className=" mx-auto">
          <Swiper
            navigation={true}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            modules={[Navigation, Autoplay]}
            className="mySwiper"
            slidesPerView={1}
          >
            <SwiperSlide>
              <div className="relative h-screen">
                <img src="/Ecommerce-Single.png" alt="" className="h-full w-full object-cover" />

              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-screen">
                <img src="/Article-34-ecommerce-design-01.png" alt="" className="h-full w-full object-cover" />

              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-screen">
                <img src="/eCommerce-Tag.webp" alt="" className="h-full w-full object-cover" />

              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>
      <section className='p-10 '>
        <h1 className='text-center mt-10 font-bold text-4xl text-indigo-600'>Our Product</h1>
      <div className='bg-gray-100 shadow-2xl max-w-[85rem] mx-auto rounded-2xl p-10 mt-10'>
          <div className='grid grid-cols-3 ml-5 '>
         {products.map((item, index) => {
              return (
                    <Link to="/detail">  <div key={index} className=' bg-amber-50 shadow-2xl rounded-2xl w-80 mt-15 ml-10 p-5'>
                  <div className=''>
                    <img src={item.image} className='w-60 h-60 mt-5 ml-6 shadow-2xl rounded-2xl' />
                  </div>
                  <div>
                    <h1 className='text-green-500 font-bold text-4xl mt-6 text-center'>{item.price}</h1>
                  </div>
                  <div className='mt-5 ml-10'>
                    <h1>{item.product_name}</h1>
                  </div>
                  <div className='mt-5 ml-10'>
                    <h1>{item.description}</h1>
                  </div>
                  <div className='mt-5 ml-10'>
                    <h1>{item.category}</h1>
                  </div>

                  <div className='mt-10 '>
                    <button className='bg-amber-300 p-5 rounded-2xl '><i class="fi fi-br-indian-rupee-sign  "></i> buy now</button>
                    <button className='bg-amber-300 p-5 rounded-2xl ml-4'><i class="fi fi-rr-shopping-cart-add"></i> Add Cart</button>
                  </div>
                </div>
                   </Link>
              )
            })}
          </div>

        </div>
     
      </section>



    </>
  )
}