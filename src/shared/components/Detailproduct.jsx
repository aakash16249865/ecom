export default function Detailproduct() {
    return (
        <>
            <section className="py-16 mt-20">
    <div className="max-w-[95rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-10 shadow-xl rounded-2xl bg-white">

            <div className="flex">
                <div className="gap-5">
                    <img src="/apple-iphone-13-pro-graphite.webp" className="w-20 h-20 border-2 rounded-md cursor-pointer hover:scale-105 transition" />
                    <img src="/apple-iphone-13-pro-graphite.webp" className="w-20 h-20 border-2 mt-5 rounded-md cursor-pointer hover:scale-105 transition" />
                    <img src="/apple-iphone-13-pro-graphite.webp" className="w-20 h-20 border-2 mt-5 rounded-md cursor-pointer hover:scale-105 transition" />
                    <img src="/apple-iphone-13-pro-graphite.webp" className="w-20 h-20 border-2 mt-5 rounded-md cursor-pointer hover:scale-105 transition" />
                </div>
                <div>
                    <img
                        src="/apple-iphone-13-pro-graphite.webp"
                        className="w-72 h-[22rem] ml-20"
                    />
                </div>
            </div>

            <div className="pr-10">
                <h1 className="font-semibold text-2xl">
                    Apple iPhone 13 Pro (Graphite, 128 GB)
                </h1>

                <div className="flex items-center gap-3 mt-3">
                    <span className="bg-green-600 text-white px-2 py-1 rounded-md text-sm">
                        4.7 ★
                    </span>
                    <p className="text-gray-500">2,45,620 Ratings & 12,532 Reviews</p>
                </div>

                <div className="mt-6">
                    <h1 className="font-bold text-4xl text-green-700">₹1,09,999</h1>
                    <p className="text-gray-500 line-through">₹1,29,900</p>
                    <p className="text-green-600 font-medium">15% Off</p>
                </div>

            
                <div className="flex gap-5 mt-8">
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-lg font-semibold shadow-md transition"><i class="fi fi-br-indian-rupee-sign  "></i> 
                        Buy Now
                    </button>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold shadow-md transition">
                      <i class="fi fi-rr-shopping-cart-add"></i>  Add to Cart
                    </button>
                </div>
                

                <div className="mt-10">
                    <h1 className="font-bold text-lg">Available Offers</h1>

                    <div className="space-y-3 mt-3 text-gray-700">
                        <p><i className="fi fi-sr-thumbtack mr-2"></i>Bank Offer: 10% off on Axis Bank Credit Card</p>
                        <p><i className="fi fi-sr-thumbtack mr-2"></i>Special Price: Get extra ₹3000 off (price inclusive)</p>
                        <p><i className="fi fi-sr-thumbtack mr-2"></i>No Cost EMI starting from ₹4,599/month</p>
                        <p><i className="fi fi-sr-thumbtack mr-2"></i>Exchange Offer: Up to ₹25,000 off on exchange</p>
                    </div>
                </div>

                <div className="mt-10">
                    <h2 className="text-xl font-semibold">Product Highlights</h2>
                    <ul className="list-disc ml-6 mt-3 text-gray-700 leading-7">
                        <li>128 GB ROM</li>
                        <li>15.49 cm (6.1 inch) Super Retina XDR Display</li>
                        <li>12MP + 12MP + 12MP | 12MP Front Camera</li>
                        <li>A15 Bionic Chip | 6-core CPU</li>
                        <li>Ceramic Shield, tougher than any smartphone glass</li>
                        <li>IP68 Water Resistant</li>
                    </ul>
                </div>

                <div className="mt-10">
                    <h2 className="text-xl font-semibold">Description</h2>
                    <p className="text-gray-600 mt-3 leading-7">
                        The iPhone 13 Pro brings a stunning display, powerful A15 Bionic
                        chip, and a Pro camera system that captures breathtaking photos and
                        videos. Featuring an elegant design, long-lasting battery life, and
                        advanced performance, it's built for users who demand the best.
                        The Super Retina XDR display offers incredible clarity, and the
                        ProMotion technology delivers seamless scrolling and responsiveness.
                    </p>
                </div>

            </div>
        </div>
    </div>
</section>



        </>
    )
}