function CategoryCard({category}){
    return (
       <div className="group relative overflow-hidden rounded-lg cursor-pointer">
        <img 
        src={category.image}
        alt={category.name}
        className="w-full h-80 object-cover group-hover: scale-105 transition duration-500" />

        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition">
        </div>

        <h3 className="absolute bottom-6 left-6 text-2xl font-semibold text-white">
            {category.name}
        </h3>

       </div>
    );
}

export default CategoryCard;