import React from 'react';
import { FaLeaf, FaAppleAlt, FaCarrot, FaBreadSlice, FaDrumstickBite, FaFish, FaGlassWhiskey, FaEgg } from 'react-icons/fa';

const CategorySection = () => {
  const categories = [
    {
      id: 1,
      name: 'Fresh Vegetables',
      icon: FaCarrot,
      color: 'from-green-400 to-green-600',
      count: '150+ items',
      image: '/images/organic-background-green-vegetarian-nutrition.jpg'
    },
    {
      id: 2,
      name: 'Fresh Fruits',
      icon: FaAppleAlt,
      color: 'from-orange-400 to-orange-600',
      count: '120+ items',
      image: '/images/fresh-apples-leaves-board-dark-surface.jpg'
    },
    {
      id: 3,
      name: 'Organic Products',
      icon: FaLeaf,
      color: 'from-emerald-400 to-emerald-600',
      count: '80+ items',
      image: '/images/flying-fresh-green-leaves-plum-tree-tea-isolated-white-background-leafage-levitation-concept-botanical-pattern-collage-close-up-copy-space.jpg'
    },
    {
      id: 4,
      name: 'Bakery & Breads',
      icon: FaBreadSlice,
      color: 'from-amber-400 to-amber-600',
      count: '45+ items',
      image: '/images/thought-catalog-EMX1eJ1BcgU-unsplash.jpg'
    },
    {
      id: 5,
      name: 'Meat & Poultry',
      icon: FaDrumstickBite,
      color: 'from-red-400 to-red-600',
      count: '60+ items',
      image: '/images/engin-akyurt-1EjWR3oagkg-unsplash.jpg'
    },
    {
      id: 6,
      name: 'Fish & Seafood',
      icon: FaFish,
      color: 'from-blue-400 to-blue-600',
      count: '35+ items',
      image: '/images/engin-akyurt-S8dpusu1qc8-unsplash.jpg'
    },
    {
      id: 7,
      name: 'Dairy & Eggs',
      icon: FaGlassWhiskey,
      color: 'from-purple-400 to-purple-600',
      count: '70+ items',
      image: '/images/engin-akyurt-jPVcZsxRGJo-unsplash.jpg'
    },
    {
      id: 8,
      name: 'Fresh Eggs',
      icon: FaEgg,
      color: 'from-yellow-400 to-yellow-600',
      count: '25+ items',
      image: '/images/cea9746f-90a6-4574-8e54-b5da1f088e2c.jpg'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {categories.map((category) => (
        <div
          key={category.id}
          className="group bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2"
        >
          {/* Category Image */}
          <div className="relative h-32 overflow-hidden">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Icon */}
            <div className={`absolute top-3 right-3 p-2 rounded-full bg-gradient-to-r ${category.color} text-white shadow-lg`}>
              <category.icon className="text-lg" />
            </div>
          </div>

          {/* Category Info */}
          <div className="p-4 text-center">
            <h3 className="font-semibold text-gray-900 text-sm mb-2 group-hover:text-primary-600 transition-colors">
              {category.name}
            </h3>
            <p className="text-xs text-gray-500">
              {category.count}
            </p>
          </div>

          {/* Hover Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      ))}
    </div>
  );
};

export default CategorySection; 