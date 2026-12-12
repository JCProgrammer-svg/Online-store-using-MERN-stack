function Button({children, className=""}){
    return(
       <button
       className={`px-5 py-2 rounded-full bg-[#29443B] text-[#222222] hover:bg-[#1F352E] transition ${className}`}>
        {children}

       </button>
    )
}

export default Button;