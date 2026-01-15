// app/components/Navbar.js
"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { FiSearch, FiUser, FiHeart, FiShoppingCart, FiMenu, FiX } from "react-icons/fi"
import { FaTint, FaFilter, FaIndustry, FaWater } from "react-icons/fa"
import Image from "next/image"

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isMobile, setIsMobile] = useState(false)

    // Check if the screen is mobile on component mount and window resize
    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth < 768)
        }
        
        // Initial check
        checkIfMobile()
        
        // Add event listener
        window.addEventListener('resize', checkIfMobile)
        
        // Cleanup
        return () => window.removeEventListener('resize', checkIfMobile)
    }, [])

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            {/* Top Bar */}
            <div className="w-full bg-blue-950 text-white py-2 hidden md:block">
                <div className="container mx-auto px-4 flex">
                    <div className="border-r border-white/20 pr-6">Live Chat Support Mon-Sat: 11:00 AM - 7:00 PM</div>
                    <div className="border-r border-white/20 px-6">Shipping Policy</div>
                    <div className="px-6">Terms and Services</div>
                </div>
            </div>

            {/* Main Navigation */}
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Image 
                            src="/logo.png" 
                            width={150} 
                            height={50} 
                            alt="Aqua R.O. Water Filter Logo" 
                            className="h-12 w-auto"
                        />
                    </div>

                    {/* Desktop Search Bar - Hidden on mobile */}
                    <div className="hidden md:flex flex-1 max-w-2xl mx-8">
                        <input
                            type="text"
                            placeholder="Search for products"
                            className="w-full h-12 border border-gray-300 rounded-l-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button className="h-12 bg-blue-600 text-white px-6 rounded-r-lg hover:bg-blue-700 transition-colors">
                            <FiSearch className="text-xl" />
                        </button>
                    </div>

                    {/* Desktop Icons - Hidden on mobile */}
                    <div className="hidden md:flex items-center space-x-6">
                        <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                            <FiUser className="text-xl" />
                            <span className="text-sm font-medium">Login</span>
                        </button>
                        <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                            <FiHeart className="text-xl" />
                            <span className="text-sm font-medium">Wishlist</span>
                        </button>
                        <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                            <FiShoppingCart className="text-xl" />
                            <span className="text-sm font-medium">Cart</span>
                            <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                0
                            </span>
                        </button>
                    </div>

                    {/* Mobile Menu Button - Only shows on mobile */}
                    <div className="md:hidden">
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-gray-700 hover:text-blue-600 p-2"
                        >
                            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu - Only shows when toggled */}
                {isMenuOpen && isMobile && (
                    <div className="md:hidden bg-white py-4 px-4 shadow-lg rounded-lg mt-2">
                        <div className="mb-4">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search for products"
                                    className="w-full h-12 border border-gray-300 rounded-lg px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <FiSearch className="absolute left-3 top-3.5 text-gray-400 text-xl" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 w-full p-2">
                                <FiUser className="text-xl" />
                                <span>Login / Register</span>
                            </button>
                            <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 w-full p-2">
                                <FiHeart className="text-xl" />
                                <span>Wishlist</span>
                            </button>
                            <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 w-full p-2">
                                <FiShoppingCart className="text-xl" />
                                <span>Cart (0)</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* Categories - Below the main nav on desktop, hidden on mobile */}
                <div className="hidden md:flex justify-center space-x-8 py-3 border-t border-gray-100 mt-3">
                    <a href="#" className="text-gray-700 hover:text-blue-600 font-medium text-sm uppercase tracking-wider transition-colors">
                        Domestic Water Filter
                    </a>
                    <a href="#" className="text-gray-700 hover:text-blue-600 font-medium text-sm uppercase tracking-wider transition-colors">
                        Filter And Accessories
                    </a>
                    <a href="#" className="text-gray-700 hover:text-blue-600 font-medium text-sm uppercase tracking-wider transition-colors">
                        Industrial Water Filter
                    </a>
                    <a href="#" className="text-gray-700 hover:text-blue-600 font-medium text-sm uppercase tracking-wider transition-colors">
                        Reverse Osmosis System
                    </a>
                </div>
            </div>

            {/* Mobile Categories - Only shows on mobile */}
            {isMenuOpen && isMobile && (
                <div className="md:hidden bg-gray-50 p-4">
                    <div className="space-y-2">
                        <a href="#" className="block py-2 px-3 text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                            Domestic Water Filter
                        </a>
                        <a href="#" className="block py-2 px-3 text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                            Filter And Accessories
                        </a>
                        <a href="#" className="block py-2 px-3 text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                            Industrial Water Filter
                        </a>
                        <a href="#" className="block py-2 px-3 text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                            Reverse Osmosis System
                        </a>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar