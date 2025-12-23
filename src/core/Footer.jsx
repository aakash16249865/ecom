export default function Footer() {
    return (
        <>


            <footer class="bg-blue-300 w-full shadow-xs ">
                <div class="w-full   ">
                    <div class="sm:flex sm:items-center sm:justify-between">
                        <a href="#" className="flex items-center  ">
                         
                            <span className="text-heading self-center text-2xl font-semibold whitespace-nowrap ml-20 mt-20">ecom</span>
                        </a>
                        <ul class="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0 mr-20 mt-20">
                            
                            <li>
                                <a href="#" className="hover:underline me-4 md:me-6 text-2xl">Our product</a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline me-4 md:me-6 text-2xl">order</a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline text-2xl">Contact</a>
                            </li>
                        </ul>
                    </div>
                    <hr className="my-6 border-default sm:mx-auto lg:my-8" />
                    <span className ="block text-sm text-body sm:text-center">© 2025 <a href="https://flowbite.com/" class="hover:underline">ecome</a>. All Rights Reserved.</span>
                </div>
            </footer>




        </>
    )
}