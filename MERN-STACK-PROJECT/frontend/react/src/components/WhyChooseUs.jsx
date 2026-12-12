function WhyChooseUs({feature}){
    return(
        <div className="text-center p-6">
            <div className="w-14 h-14 mx-auto flex justify-center items-center rounded-full bg-[#F8F6F1] text-[#29443B] text-xl">
                <i className={`fa-solid ${feature.icon}`}></i>
            </div>

            <h3 className="mt-5 text-lg font-semibold text-[#222222]">
                {feature.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#6B6B6B]">
                {feature.description}
            </p>

        </div>
    )
}

export default WhyChooseUs;