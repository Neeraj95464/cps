

import React, { useState, useEffect } from 'react';
import { 
  Search, ShoppingCart, User, Menu, Phone, Mail, MapPin, Facebook, 
  Twitter, Instagram, ChevronDown, Star, Filter, Heart, X, 
  Truck, Package, Shield, CreditCard, Clock, ChevronRight,
  Settings, Zap, Tag, TrendingUp, Award, Bell, Check
} from 'lucide-react';

// Mock Data
const allProducts = [
  { id: 1, name: 'Premium Brake Pad Set', price: 2499, rating: 4.5, reviews: 234, image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop', category: 'Brake System', brand: 'Bosch', make: 'Honda', model: 'City', year: '2018-2023', discount: 15, inStock: true, featured: true },
  { id: 2, name: 'Engine Oil Filter', price: 399, rating: 4.8, reviews: 567, image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=400&h=400&fit=crop', category: 'Filters', brand: 'Mahle', make: 'Maruti', model: 'Swift', year: '2015-2023', discount: 0, inStock: true, featured: true },
  { id: 3, name: 'NGK Spark Plug Set (4pc)', price: 1299, rating: 4.6, reviews: 445, image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop', category: 'Engine Parts', brand: 'NGK', make: 'Hyundai', model: 'i20', year: '2014-2023', discount: 20, inStock: true, featured: true },
  { id: 4, name: 'K&N Air Filter', price: 1599, rating: 4.7, reviews: 332, image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=400&fit=crop', category: 'Filters', brand: 'K&N', make: 'Toyota', model: 'Innova', year: '2016-2023', discount: 10, inStock: true, featured: false },
  { id: 5, name: 'Monroe Shock Absorber', price: 3999, rating: 4.4, reviews: 198, image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=400&fit=crop', category: 'Suspension', brand: 'Monroe', make: 'Honda', model: 'City', year: '2014-2023', discount: 0, inStock: true, featured: false },
  { id: 6, name: 'LED Headlight Assembly', price: 4599, rating: 4.9, reviews: 423, image: 'https://images.unsplash.com/photo-1449130015084-2d48d3b5c060?w=400&h=400&fit=crop', category: 'Lighting', brand: 'Philips', make: 'Maruti', model: 'Baleno', year: '2015-2023', discount: 25, inStock: true, featured: true },
  { id: 7, name: 'Aluminum Radiator', price: 5999, rating: 4.5, reviews: 267, image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=400&fit=crop', category: 'Cooling System', brand: 'Denso', make: 'Hyundai', model: 'Creta', year: '2015-2023', discount: 0, inStock: false, featured: false },
  { id: 8, name: 'Exide Car Battery 12V', price: 6499, rating: 4.8, reviews: 890, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&h=400&fit=crop', category: 'Electrical', brand: 'Exide', make: 'Universal', model: 'All Models', year: '2010-2023', discount: 15, inStock: true, featured: true },
  { id: 9, name: 'Clutch Plate Assembly', price: 3299, rating: 4.3, reviews: 156, image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop', category: 'Transmission', brand: 'Valeo', make: 'Maruti', model: 'Swift', year: '2014-2023', discount: 12, inStock: true, featured: false },
  { id: 10, name: 'Fuel Pump Assembly', price: 4899, rating: 4.6, reviews: 234, image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=400&h=400&fit=crop', category: 'Fuel System', brand: 'Bosch', make: 'Honda', model: 'City', year: '2014-2023', discount: 0, inStock: true, featured: false },
  { id: 11, name: 'Xenon HID Kit', price: 8999, rating: 4.7, reviews: 445, image: 'https://images.unsplash.com/photo-1449130015084-2d48d3b5c060?w=400&h=400&fit=crop', category: 'Lighting', brand: 'Osram', make: 'Universal', model: 'All Models', year: '2010-2023', discount: 30, inStock: true, featured: true },
  { id: 12, name: 'Carbon Cabin Air Filter', price: 899, rating: 4.5, reviews: 678, image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=400&fit=crop', category: 'Filters', brand: 'Mann', make: 'Hyundai', model: 'Venue', year: '2019-2023', discount: 0, inStock: true, featured: false }
];

const carMakes = ['All Makes', 'Maruti Suzuki', 'Hyundai', 'Honda', 'Toyota', 'Mahindra', 'Tata', 'Kia', 'Volkswagen'];
const categories = ['All Categories', 'Engine Parts', 'Brake System', 'Suspension', 'Electrical', 'Body Parts', 'Filters', 'Lighting', 'Cooling System', 'Transmission', 'Fuel System', 'Exhaust','Something Other'];
const brands = ['All Brands', 'Bosch', 'Denso', 'NGK', 'ACDelco', 'Mahle', 'Valeo', 'Continental', 'ZF', 'Monroe', 'Exide', 'K&N', 'Mann', 'Philips', 'Osram'];

export default function CPSAutoPartsStore() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState('All Makes');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [notification, setNotification] = useState('');

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  const addToCart = (product) => {
    const existing = cartItems.find(item => item.id === product.id);
    if (existing) {
      setCartItems(cartItems.map(item => 
        item.id === product.id ? {...item, quantity: item.quantity + 1} : item
      ));
    } else {
      setCartItems([...cartItems, {...product, quantity: 1}]);
    }
    showNotification(`${product.name} added to cart!`);
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCartItems(cartItems.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? {...item, quantity: newQty} : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
      showNotification('Removed from wishlist');
    } else {
      setWishlist([...wishlist, productId]);
      showNotification('Added to wishlist!');
    }
  };

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMake = selectedMake === 'All Makes' || product.make === selectedMake;
    const matchesCategory = selectedCategory === 'All Categories' || product.category === selectedCategory;
    const matchesBrand = selectedBrand === 'All Brands' || product.brand === selectedBrand;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    
    return matchesSearch && matchesMake && matchesCategory && matchesBrand && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'popular') return b.reviews - a.reviews;
    return b.featured ? 1 : -1;
  });

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const Header = () => (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white py-2 text-center text-sm font-medium">
        🎉 MEGA SALE! Up to 30% OFF on selected items | Free Shipping on orders above ₹2000
      </div>

      {/* Top Info Bar */}
      <div className="bg-gray-900 text-gray-300 py-2 border-b border-gray-800">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <Phone size={14} /> +91 1800-123-4567
            </span>
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <Mail size={14} /> support@cps.com
            </span>
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <Clock size={14} /> Mon-Sat: 9AM-8PM
            </span>
          </div>
          <div className="flex gap-4 items-center">
            <button className="hover:text-white transition-colors">Track Order</button>
            <button className="hover:text-white transition-colors">Help Center</button>
            <button className="hover:text-white transition-colors flex items-center gap-1">
              <Bell size={14} /> Offers
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      {/* <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-6">
 
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl blur-sm"></div>
                <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white font-bold text-2xl px-5 py-3 rounded-xl shadow-xl transform hover:scale-105 transition-transform">
                  CPS
                </div>
              </div>
              <div>
                <div className="font-bold text-xl text-gray-800">Auto Parts</div>
                <div className="text-xs text-gray-500">Genuine • Quality • Trusted</div>
              </div>
            </div>

            <div className="flex-1 max-w-3xl">
              <div className="bg-gray-50 rounded-2xl p-4 shadow-inner">
                <div className="flex gap-2 mb-3">
                  <select 
                    value={selectedMake}
                    onChange={(e) => setSelectedMake(e.target.value)}
                    className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
                  >
                    {carMakes.map(make => <option key={make}>{make}</option>)}
                  </select>
                  <input
                    type="text"
                    placeholder="Model (e.g., City, Swift)"
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white flex-1"
                  />
                  <input
                    type="text"
                    placeholder="Year"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-24 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by part name, part number, or brand..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-6 py-3 pr-32 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 bg-white transition-all"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
                    <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition-all font-semibold text-sm">
                      By Part
                    </button>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold flex items-center gap-2">
                      <Search size={18} /> Search
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentPage('wishlist')}
                className="relative p-3 hover:bg-gray-100 rounded-xl transition-colors group"
              >
                <Heart size={24} className="group-hover:text-red-500 transition-colors" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
                <div className="text-xs mt-1 text-gray-600">Wishlist</div>
              </button>
              
              <button 
                onClick={() => setCurrentPage('account')}
                className="p-3 hover:bg-gray-100 rounded-xl transition-colors group"
              >
                <User size={24} className="group-hover:text-blue-600 transition-colors" />
                <div className="text-xs mt-1 text-gray-600">Account</div>
              </button>
              
              <button 
                onClick={() => setCurrentPage('cart')}
                className="relative p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all group"
              >
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold animate-pulse">
                    {cartCount}
                  </span>
                )}
                <div className="text-xs mt-1">₹{cartTotal.toLocaleString()}</div>
              </button>
            </div>
          </div>

          <nav className="mt-4 flex items-center justify-between border-t pt-4">
            <div className="flex gap-1">
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                <Menu size={18} /> All Categories <ChevronDown size={16} />
              </button>
              <button onClick={() => setCurrentPage('deals')} className="px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors font-medium flex items-center gap-2">
                <Zap size={18} className="text-orange-500" /> Hot Deals
              </button>
              <button onClick={() => setCurrentPage('newArrivals')} className="px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors font-medium flex items-center gap-2">
                <TrendingUp size={18} className="text-green-500" /> New Arrivals
              </button>
              <button onClick={() => setCurrentPage('bestsellers')} className="px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors font-medium flex items-center gap-2">
                <Award size={18} className="text-purple-500" /> Best Sellers
              </button>
              <button onClick={() => setCurrentPage('brands')} className="px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors font-medium">
                Top Brands
              </button>
              <button onClick={() => setCurrentPage('about')} className="px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors font-medium">
                About Us
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Package size={16} className="text-blue-600" />
              <span className="text-gray-600">Free shipping on orders ₹2000+</span>
            </div>
          </nav>
        </div>
      </header> */}

      <header className="bg-white shadow sticky top-0 z-50">
  <div className="container mx-auto px-4 py-2 flex items-center justify-between">
    {/* Logo */}
    <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg blur-sm"></div>
        <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white font-bold text-xl px-4 py-2 rounded-lg shadow-md hover:scale-105 transition-transform">
          CPS
        </div>
      </div>
      <div>
        <div className="font-semibold text-lg text-gray-800">Auto Parts</div>
        <div className="text-xs text-gray-500">Genuine • Quality • Trusted</div>
      </div>
    </div>

    {/* Compact Search */}
    <div className="flex-1 max-w-md mx-4 relative">
      <input
        type="text"
        placeholder="Search parts, brands..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-4 py-2 pl-10 border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      />
      <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
    </div>

    {/* User Actions */}
    <div className="flex items-center gap-3">
      <button onClick={() => setCurrentPage('wishlist')} className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
        <Heart size={22} className="text-gray-600 hover:text-red-500 transition-colors" />
        {wishlist.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
            {wishlist.length}
          </span>
        )}
      </button>
      <button onClick={() => setCurrentPage('account')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
        <User size={22} className="text-gray-600 hover:text-blue-600 transition-colors" />
      </button>
      <button onClick={() => setCurrentPage('cart')} className="relative p-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all">
        <ShoppingCart size={22} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold animate-pulse">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </div>

  {/* Navigation */}
  <nav className="bg-gray-50 border-t">
    <div className="container mx-auto px-4 flex items-center justify-between text-sm py-2">
      <div className="flex gap-2">
        <button className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
          <Menu size={16} /> All Categories <ChevronDown size={14} />
        </button>
        <button onClick={() => setCurrentPage('deals')} className="px-3 py-1 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1 font-medium">
          <Zap size={16} className="text-orange-500" /> Hot Deals
        </button>
        <button onClick={() => setCurrentPage('newArrivals')} className="px-3 py-1 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1 font-medium">
          <TrendingUp size={16} className="text-green-500" /> New Arrivals
        </button>
        <button onClick={() => setCurrentPage('bestsellers')} className="px-3 py-1 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1 font-medium">
          <Award size={16} className="text-purple-500" /> Best Sellers
        </button>
      </div>
      <div className="text-gray-600 flex items-center gap-1">
        <Package size={14} className="text-blue-600" /> Free shipping ₹2000+
      </div>
    </div>
  </nav>
</header>

    </>
  );

  const HomePage = () => (
    <div>
      {/* Hero Section with Modern Design */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-700 to-purple-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
                🔥 Limited Time Offer - Up to 30% OFF
              </div>
              <h1 className="text-6xl font-bold mb-6 leading-tight">
                Premium Auto Parts<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
                  At Your Doorstep
                </span>
              </h1>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                Discover genuine parts for all major brands. Lightning-fast delivery. 
                100% quality guaranteed. Expert support available 24/7.
              </p>
              <div className="flex gap-4 mb-8">
                <button 
                  onClick={() => setCurrentPage('products')}
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
                >
                  Shop Now →
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all">
                  Browse Catalog
                </button>
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold">50K+</div>
                  <div className="text-blue-200 text-sm">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">100+</div>
                  <div className="text-blue-200 text-sm">Brands</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">2L+</div>
                  <div className="text-blue-200 text-sm">Happy Customers</div>
                </div>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=600&fit=crop" alt="Auto Parts" className="rounded-3xl shadow-2xl" />
              </div>
              <div className="absolute top-10 -left-10 bg-white text-gray-800 p-6 rounded-2xl shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="bg-green-500 text-white p-3 rounded-xl">
                    <Check size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-xl">100%</div>
                    <div className="text-sm text-gray-600">Genuine Parts</div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-10 -right-10 bg-white text-gray-800 p-6 rounded-2xl shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-500 text-white p-3 rounded-xl">
                    <Truck size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-xl">24-48hrs</div>
                    <div className="text-sm text-gray-600">Fast Delivery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-gray-600 text-lg">Find exactly what you need for your vehicle</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.slice(1, 13).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage('products');
                }}
                className="group p-6 bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-600 hover:shadow-xl transition-all text-center"
              >
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Settings className="text-blue-600" size={28} />
                </div>
                <div className="font-semibold text-sm group-hover:text-blue-600 transition-colors">{cat}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Featured Products</h2>
              <p className="text-gray-600">Hand-picked premium parts for your vehicle</p>
            </div>
            <button 
              onClick={() => setCurrentPage('products')}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
            >
              View All <ChevronRight size={20} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allProducts.filter(p => p.featured).slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹2000', color: 'from-blue-500 to-blue-600' },
              { icon: Shield, title: 'Genuine Parts', desc: '100% authentic products', color: 'from-green-500 to-green-600' },
              { icon: Package, title: 'Easy Returns', desc: '30-day return policy', color: 'from-purple-500 to-purple-600' },
              { icon: CreditCard, title: 'Secure Payment', desc: 'Multiple payment options', color: 'from-orange-500 to-orange-600' }
            ].map((feature, i) => (
              <div key={i} className="text-center group">
                <div className={`inline-block p-6 bg-gradient-to-br ${feature.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon size={36} />
                </div>
                <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Brands */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Popular Brands We Stock</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {brands.slice(1).map((brand) => (
              <button
                key={brand}
                onClick={() => {
                  setSelectedBrand(brand);
                  setCurrentPage('products');
                }}
                className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-blue-600 hover:shadow-xl transition-all text-center group"
              >
                <div className="font-bold text-lg group-hover:text-blue-600 transition-colors">{brand}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all group overflow-hidden border border-gray-100">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            -{product.discount}% OFF
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold">Out of Stock</span>
          </div>
        )}
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 left-3 bg-white p-2 rounded-full shadow-lg hover:bg-red-50 transition-all z-10"
        >
          <Heart
            size={20}
            className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
          />
        </button>
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="flex-1 bg-white text-gray-800 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors">
            Quick View
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full font-semibold">{product.category}</span>
          <span className="text-xs text-gray-500">{product.brand}</span>
        </div>
        <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{product.name}</h3>
        <div className="text-xs text-gray-500 mb-2">
          Fits: {product.make} {product.model} ({product.year})
        </div>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
            ))}
          </div>
          <span className="text-sm text-gray-600">({product.rating})</span>
          <span className="text-xs text-gray-400">• {product.reviews} reviews</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-blue-600">₹{product.price.toLocaleString()}</div>
            {product.discount > 0 && (
              <div className="text-sm text-gray-400 line-through">
                ₹{Math.round(product.price / (1 - product.discount / 100)).toLocaleString()}
              </div>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
            className={`${product.inStock ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gray-300 cursor-not-allowed'} text-white px-4 py-2 rounded-lg transition-all font-semibold text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-1`}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );

  const ProductsPage = () => (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <span className="cursor-pointer hover:text-blue-600" onClick={() => setCurrentPage('home')}>Home</span>
          <ChevronRight size={16} />
          <span className="text-gray-800 font-semibold">Products</span>
        </div>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <div className="w-80 bg-white rounded-2xl shadow-lg p-6 h-fit sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Filter size={20} /> Filters
              </h3>
              <button 
                onClick={() => {
                  setSelectedCategory('All Categories');
                  setSelectedBrand('All Brands');
                  setSelectedMake('All Makes');
                  setPriceRange([0, 10000]);
                }}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Clear All
              </button>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="font-bold mb-3 text-gray-800">Category</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div className="mb-6 border-t pt-6">
              <h4 className="font-bold mb-3 text-gray-800">Brand</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                    <input
                      type="radio"
                      name="brand"
                      checked={selectedBrand === brand}
                      onChange={() => setSelectedBrand(brand)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6 border-t pt-6">
              <h4 className="font-bold mb-3 text-gray-800">Price Range</h4>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>₹{priceRange[0]}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Stock Filter */}
            <div className="border-t pt-6">
              <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                <input type="checkbox" className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold">In Stock Only</span>
              </label>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort and View Options */}
            <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 flex items-center justify-between">
              <div className="text-gray-600">
                Showing <span className="font-bold text-gray-800">{filteredProducts.length}</span> products
              </div>
              <div className="flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="featured">Featured</option>
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search criteria</p>
                <button
                  onClick={() => {
                    setSelectedCategory('All Categories');
                    setSelectedBrand('All Brands');
                    setSearchQuery('');
                  }}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const CartPage = () => (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart ({cartCount} items)</h1>
        
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-2xl font-bold mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add some products to get started!</p>
            <button
              onClick={() => setCurrentPage('products')}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl shadow-lg p-6 flex gap-6">
                  <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded-xl" />
                  <div className="flex-1">
                    <h3 className="font-bold text-xl mb-2">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{item.brand} • {item.category}</p>
                    <p className="text-xs text-gray-500 mb-4">Fits: {item.make} {item.model}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 border-2 border-gray-300 rounded-lg hover:border-blue-600 transition-colors"
                        >
                          -
                        </button>
                        <span className="font-bold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 border-2 border-gray-300 rounded-lg hover:border-blue-600 transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">₹{(item.price * item.quantity).toLocaleString()}</div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-sm text-red-600 hover:text-red-700 mt-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h3 className="font-bold text-xl mb-6">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">{cartTotal >= 2000 ? 'FREE' : '₹150'}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (18%)</span>
                    <span>₹{Math.round(cartTotal * 0.18).toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-blue-600">₹{(cartTotal + Math.round(cartTotal * 0.18) + (cartTotal >= 2000 ? 0 : 150)).toLocaleString()}</span>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all mb-3">
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => setCurrentPage('products')}
                  className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-all"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const WishlistPage = () => {
    const wishlistProducts = allProducts.filter(p => wishlist.includes(p.id));
    
    return (
      <div className="py-8 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">My Wishlist ({wishlist.length} items)</h1>
          
          {wishlistProducts.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">💝</div>
              <h3 className="text-2xl font-bold mb-2">Your wishlist is empty</h3>
              <p className="text-gray-600 mb-6">Save items you love for later!</p>
              <button
                onClick={() => setCurrentPage('products')}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const Footer = () => (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white font-bold text-2xl px-5 py-3 rounded-xl">
                CPS
              </div>
              <div>
                <div className="font-bold text-xl text-white">Auto Parts</div>
                <div className="text-xs text-gray-400">Your Trusted Partner</div>
              </div>
            </div>
            <p className="text-sm mb-6 text-gray-400 leading-relaxed">
              Leading supplier of premium auto parts across India. We ensure 100% genuine products 
              with fast delivery and excellent customer service. Your vehicle deserves the best.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center hover:bg-pink-700 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Our Story</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Careers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Blog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Press</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4 text-lg">Support</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Help Center</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Track Order</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Shipping Info</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Returns</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Warranty</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4 text-lg">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-blue-400" />
                <span>Plot No. 123, Auto Hub,<br/>Sector 18, Gurugram,<br/>Haryana - 122015</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400" />
                <span>+91 1800-123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400" />
                <span>support@cps.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2024 CPS Auto Parts Store. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-24 right-4 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-slide-in flex items-center gap-3">
          <Check size={20} />
          <span className="font-semibold">{notification}</span>
        </div>
      )}
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'products' && <ProductsPage />}
      {currentPage === 'cart' && <CartPage />}
      {currentPage === 'wishlist' && <WishlistPage />}
      {currentPage === 'deals' && <ProductsPage />}
      {currentPage === 'newArrivals' && <ProductsPage />}
      {currentPage === 'bestsellers' && <ProductsPage />}
      {currentPage === 'brands' && <ProductsPage />}
      {currentPage === 'about' && <HomePage />}
      {currentPage === 'account' && <HomePage />}
      
      <Footer />
    </div>
  )}