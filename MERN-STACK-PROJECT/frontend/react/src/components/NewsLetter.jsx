function NewsLetter(){
    return(
        <section className="bg-[#F8F6F1] py-20">
            <div className="max-w-7xl mx-auto px-8 text-center">
                <h2 className="text-4xl font-[PlayDisplay] text-[#222222]">
                    Stay in Touch
                </h2>

                <p className="mt-3 text-[#6B6B6B]">
                    Subscribe to our newsletter and get updates about new
                    collections, exclusive offers, and fashion inspiration.
                </p>

                <div className="flex max-w-xl mx-auto mt-8">
                    <input 
                    type="text"
                    placeholder="Enter Your Email..."
                    className="flex-1 px-5 rounded-l-lg border border-[#E5E0D8] outline-none focus:border-[#29443B]"/>

                    <button className="px-6 py-3 rounded-r-lg font-[PlayDisplay] bg-[#29443B] text-white hover:bg-[#1F352E] transition">
                        Subscribe
                    </button>
                </div>

            </div>


        </section>
    )
}

export default NewsLetter;