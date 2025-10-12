import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { User, Home, Building, ChefHat, ShowerHead, Hammer, Calculator, Lock, Eye, EyeOff, LogIn, ArrowLeft, ArrowRight, CheckCircle, AlertTriangle, DollarSign, ClipboardList, Users, Settings, LogOut } from 'lucide-react';
const App = () => {
  // State management
  const [currentPage, setCurrentPage] = useState('home');
  const [userRole, setUserRole] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [squareFootage, setSquareFootage] = useState('');
  const [estimatedPrice, setEstimatedPrice] = useState(0);
  const [estimates, setEstimates] = useState([]);
  const [adminEstimates, setAdminEstimates] = useState([]);

  // Mock data for departments
  const departments = {
    newConstruction: {
      residential: {
        baseRate: 150,
        description: 'Custom homes, additions, and residential builds with attention to detail and quality craftsmanship.',
        image: 'https://placehold.co/600x400/2c3e50/ffffff?text=Residential+New+Construction'
      },
      commercial: {
        baseRate: 200,
        description: 'Office buildings, retail spaces, and commercial properties built to meet business needs and regulations.',
        image: 'https://placehold.co/600x400/3498db/ffffff?text=Commercial+New+Construction'
      }
    },
    remodeling: {
      kitchen: {
        baseRate: 120,
        description: 'Modern kitchen renovations including cabinets, countertops, appliances, and layout optimization.',
        image: 'https://placehold.co/600x400/e74c3c/ffffff?text=Kitchen+Remodeling'
      },
      bathroom: {
        baseRate: 100,
        description: 'Bathroom transformations with modern fixtures, tile work, vanities, and improved functionality.',
        image: 'https://placehold.co/600x400/9b59b6/ffffff?text=Bathroom+Remodeling'
      },
      general: {
        baseRate: 80,
        description: 'General home improvements including flooring, painting, window replacement, and structural updates.',
        image: 'https://placehold.co/600x400/f39c12/ffffff?text=General+Remodeling'
      }
    }
  };

  // Mock admin and customer credentials
  const mockUsers = {
    admin: { username: 'admin', password: 'admin123', role: 'admin' },
    customer1: { username: 'john_doe', password: 'password123', role: 'customer' },
    customer2: { username: 'jane_smith', password: 'password456', role: 'customer' }
  };

  // Sample estimates data
  const sampleEstimates = [
    { id: 1, customer: 'John Doe', department: 'kitchen', squareFootage: 250, price: 30000, date: '2023-10-15', status: 'completed' },
    { id: 2, customer: 'Jane Smith', department: 'bathroom', squareFootage: 120, price: 12000, date: '2023-10-10', status: 'pending' },
    { id: 3, customer: 'Bob Johnson', department: 'residential', squareFootage: 1800, price: 270000, date: '2023-10-05', status: 'completed' },
    { id: 4, customer: 'Alice Brown', department: 'general', squareFootage: 500, price: 40000, date: '2023-09-28', status: 'in-progress' }
  ];

  // Calculate estimate based on square footage and department
  const calculateEstimate = () => {
    if (!selectedDepartment || !squareFootage) return;
    
    let baseRate = 0;
    let departmentName = '';
    
    // Determine which department and get base rate
    if (selectedDepartment.startsWith('newConstruction_')) {
      const type = selectedDepartment.split('_')[1];
      baseRate = departments.newConstruction[type].baseRate;
      departmentName = `New Construction - ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    } else if (selectedDepartment.startsWith('remodeling_')) {
      const type = selectedDepartment.split('_')[1];
      baseRate = departments.remodeling[type].baseRate;
      departmentName = `Remodeling - ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    }
    
    const calculatedPrice = parseInt(squareFootage) * baseRate;
    setEstimatedPrice(calculatedPrice);
    
    // Create estimate object
    const newEstimate = {
      id: Date.now(),
      customer: customerInfo.name,
      email: customerInfo.email,
      phone: customerInfo.phone,
      address: customerInfo.address,
      department: departmentName,
      squareFootage: parseInt(squareFootage),
      price: calculatedPrice,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    
    // Add to estimates
    setEstimates(prev => [...prev, newEstimate]);
    setAdminEstimates(prev => [...prev, newEstimate]);
  };

  // Handle login
  const handleLogin = () => {
    const user = Object.values(mockUsers).find(u => u.username === username && u.password === password);
    
    if (user) {
      setUserRole(user.role);
      setIsLoggedIn(true);
      setErrorMessage('');
      setCurrentPage(user.role === 'admin' ? 'adminDashboard' : 'customerDashboard');
    } else {
      setErrorMessage('Invalid username or password');
    }
  };

  // Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setUsername('');
    setPassword('');
    setCurrentPage('home');
  };

  // Update estimate price (admin only)
  const updateEstimatePrice = (estimateId, newPrice) => {
    setAdminEstimates(prev => 
      prev.map(estimate => 
        estimate.id === estimateId ? { ...estimate, price: newPrice } : estimate
      )
    );
    
    setEstimates(prev => 
      prev.map(estimate => 
        estimate.id === estimateId ? { ...estimate, price: newPrice } : estimate
      )
    );
  };

  // Navigation component
  const Navigation = () => (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Building className="h-8 w-8 text-blue-400" />
              <div>
                <h1 className="text-2xl font-bold">DM GC PRO</h1>
                <p className="text-sm text-gray-400">REMODELING COMPANY</p>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-6">
              <button 
                onClick={() => setCurrentPage('home')} 
                className={`px-4 py-2 rounded-md transition-colors ${currentPage === 'home' ? 'bg-blue-600 text-white' : 'hover:bg-gray-800'}`}
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentPage('newConstruction')} 
                className={`px-4 py-2 rounded-md transition-colors ${currentPage === 'newConstruction' ? 'bg-blue-600 text-white' : 'hover:bg-gray-800'}`}
              >
                New Construction
              </button>
              <button 
                onClick={() => setCurrentPage('remodeling')} 
                className={`px-4 py-2 rounded-md transition-colors ${currentPage === 'remodeling' ? 'bg-blue-600 text-white' : 'hover:bg-gray-800'}`}
              >
                Remodeling
              </button>
              {isLoggedIn && (
                <button 
                  onClick={handleLogout} 
                  className="px-4 py-2 rounded-md hover:bg-gray-800 flex items-center space-x-1"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              )}
            </div>
          </div>
          
          {!isLoggedIn && (
            <button 
              onClick={() => setCurrentPage('login')} 
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors flex items-center space-x-1"
            >
              <LogIn className="h-4 w-4" />
              <span>Login</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );

  // Login Page
  const LoginPage = () => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Login to DM GC PRO</h2>
          <p className="text-gray-600 mt-2">Access your dashboard and manage your projects</p>
        </div>
        
        {errorMessage && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {errorMessage}
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your username"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          
          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Login
          </button>
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account? Contact us at info@dmgcpro.com
          </p>
        </div>
      </div>
    </div>
  );

  // Home Page
  const HomePage = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">DM GC PRO</h1>
              <h2 className="text-2xl md:text-3xl font-light mb-6">Your Trusted Partner in Construction & Remodeling</h2>
              <p className="text-lg mb-8">With over 15 years of experience, we deliver quality construction and remodeling services that exceed expectations.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setCurrentPage('newConstruction')}
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-medium transition-colors"
                >
                  New Construction
                </button>
                <button 
                  onClick={() => setCurrentPage('remodeling')}
                  className="bg-gray-700 hover:bg-gray-800 px-6 py-3 rounded-md font-medium transition-colors"
                >
                  Remodeling Services
                </button>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://placehold.co/600x400/2c3e50/ffffff?text=DM+GC+PRO+Construction" 
                alt="DM GC PRO Construction" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <Home className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Residential New Construction</h3>
              <p className="text-gray-600">Custom homes and additions built to your specifications.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <Building className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Commercial New Construction</h3>
              <p className="text-gray-600">Office buildings, retail spaces, and commercial properties.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <ChefHat className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Kitchen Remodeling</h3>
              <p className="text-gray-600">Transform your kitchen with modern designs and functionality.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <ShowerHead className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Bathroom Remodeling</h3>
              <p className="text-gray-600">Create a spa-like retreat with our bathroom renovation services.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose DM GC PRO?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Quality Craftsmanship</h3>
              <p className="text-gray-600">We use premium materials and employ skilled professionals to ensure every project meets the highest standards of quality.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">On-Time Delivery</h3>
              <p className="text-gray-600">We understand the importance of timelines and work efficiently to complete your project on schedule without compromising quality.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Transparent Pricing</h3>
              <p className="text-gray-600">Get accurate estimates upfront with no hidden fees. Our pricing is fair and competitive for all your construction needs.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8">Contact us today for a free consultation and estimate.</p>
          <button 
            onClick={() => setCurrentPage('newConstruction')}
            className="bg-white text-blue-900 px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );

  // New Construction Page
  const NewConstructionPage = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">New Construction Services</h1>
          <p className="mt-2 text-lg">Building your vision from the ground up</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Residential New Construction */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src={departments.newConstruction.residential.image} 
              alt="Residential New Construction" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">Residential New Construction</h2>
              <p className="text-gray-600 mb-4">{departments.newConstruction.residential.description}</p>
              <div className="flex items-center mb-4">
                <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-semibold">Base Rate: $150/sq ft</span>
              </div>
              <button 
                onClick={() => {
                  setSelectedDepartment('newConstruction_residential');
                  setCurrentPage('estimate');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Get Estimate
              </button>
            </div>
          </div>
          
          {/* Commercial New Construction */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src={departments.newConstruction.commercial.image} 
              alt="Commercial New Construction" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">Commercial New Construction</h2>
              <p className="text-gray-600 mb-4">{departments.newConstruction.commercial.description}</p>
              <div className="flex items-center mb-4">
                <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-semibold">Base Rate: $200/sq ft</span>
              </div>
              <button 
                onClick={() => {
                  setSelectedDepartment('newConstruction_commercial');
                  setCurrentPage('estimate');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Get Estimate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Remodeling Page
  const RemodelingPage = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">Remodeling Services</h1>
          <p className="mt-2 text-lg">Transform your existing space into something extraordinary</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Kitchen Remodeling */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src={departments.remodeling.kitchen.image} 
              alt="Kitchen Remodeling" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">Kitchen Remodeling</h2>
              <p className="text-gray-600 mb-4">{departments.remodeling.kitchen.description}</p>
              <div className="flex items-center mb-4">
                <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-semibold">Base Rate: $120/sq ft</span>
              </div>
              <button 
                onClick={() => {
                  setSelectedDepartment('remodeling_kitchen');
                  setCurrentPage('estimate');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Get Estimate
              </button>
            </div>
          </div>
          
          {/* Bathroom Remodeling */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src={departments.remodeling.bathroom.image} 
              alt="Bathroom Remodeling" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">Bathroom Remodeling</h2>
              <p className="text-gray-600 mb-4">{departments.remodeling.bathroom.description}</p>
              <div className="flex items-center mb-4">
                <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-semibold">Base Rate: $100/sq ft</span>
              </div>
              <button 
                onClick={() => {
                  setSelectedDepartment('remodeling_bathroom');
                  setCurrentPage('estimate');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Get Estimate
              </button>
            </div>
          </div>
          
          {/* General Remodeling */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src={departments.remodeling.general.image} 
              alt="General Remodeling" 
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">General Remodeling</h2>
              <p className="text-gray-600 mb-4">{departments.remodeling.general.description}</p>
              <div className="flex items-center mb-4">
                <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-semibold">Base Rate: $80/sq ft</span>
              </div>
              <button 
                onClick={() => {
                  setSelectedDepartment('remodeling_general');
                  setCurrentPage('estimate');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Get Estimate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Estimate Page
  const EstimatePage = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">Get Your Estimate</h1>
          <p className="mt-2 text-lg">Fill out the form below to receive a personalized estimate</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Project Information</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Square Footage</label>
              <input
                type="number"
                value={squareFootage}
                onChange={(e) => setSquareFootage(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter square footage"
                min="1"
              />
            </div>
            
            <h2 className="text-2xl font-bold mb-6 mt-8">Customer Information</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="(123) 456-7890"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your address"
                />
              </div>
            </div>
            
            <div className="flex justify-end">
              <button
                onClick={calculateEstimate}
                disabled={!squareFootage || !customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Calculate Estimate
              </button>
            </div>
          </div>
          
          {estimatedPrice > 0 && (
            <div className="mt-8 bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-4">Your Estimate</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-gray-600">Customer Name:</p>
                  <p className="font-semibold">{customerInfo.name}</p>
                </div>
                
                <div>
                  <p className="text-gray-600">Email:</p>
                  <p className="font-semibold">{customerInfo.email}</p>
                </div>
                
                <div>
                  <p className="text-gray-600">Phone:</p>
                  <p className="font-semibold">{customerInfo.phone}</p>
                </div>
                
                <div>
                  <p className="text-gray-600">Address:</p>
                  <p className="font-semibold">{customerInfo.address}</p>
                </div>
                
                <div>
                  <p className="text-gray-600">Project Type:</p>
                  <p className="font-semibold">
                    {selectedDepartment.startsWith('newConstruction_') ? 
                      `New Construction - ${selectedDepartment.split('_')[1].charAt(0).toUpperCase() + selectedDepartment.split('_')[1].slice(1)}` : 
                      `Remodeling - ${selectedDepartment.split('_')[1].charAt(0).toUpperCase() + selectedDepartment.split('_')[1].slice(1)}`
                    }
                  </p>
                </div>
                
                <div>
                  <p className="text-gray-600">Square Footage:</p>
                  <p className="font-semibold">{squareFootage} sq ft</p>
                </div>
              </div>
              
              <div className="border-t pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">Total Estimated Cost</h3>
                  <span className="text-2xl font-bold text-green-600">${estimatedPrice.toLocaleString()}</span>
                </div>
                
                <p className="text-gray-600 mb-6">This is an estimated cost based on the information provided. A detailed quote will be prepared after our team reviews your project requirements.</p>
                
                <div className="flex space-x-4">
                  <button
                    onClick={() => {
                      setEstimatedPrice(0);
                      setSquareFootage('');
                      setCustomerInfo({ name: '', email: '', phone: '', address: '' });
                    }}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors"
                  >
                    Reset Form
                  </button>
                  
                  {isLoggedIn ? (
                    <button
                      onClick={() => setCurrentPage(userRole === 'admin' ? 'adminDashboard' : 'customerDashboard')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
                    >
                      View Dashboard
                    </button>
                  ) : (
                    <button
                      onClick={() => setCurrentPage('login')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
                    >
                      Login to Save
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Admin Dashboard
  const AdminDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-900 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm">Welcome, Admin</span>
              <button 
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md transition-colors flex items-center space-x-1"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600 mr-4" />
              <div>
                <p className="text-gray-600">Total Estimates</p>
                <p className="text-2xl font-bold">{adminEstimates.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-600 mr-4" />
              <div>
                <p className="text-gray-600">Total Value</p>
                <p className="text-2xl font-bold">${adminEstimates.reduce((sum, est) => sum + est.price, 0).toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <ClipboardList className="h-8 w-8 text-purple-600 mr-4" />
              <div>
                <p className="text-gray-600">Pending Estimates</p>
                <p className="text-2xl font-bold">{adminEstimates.filter(est => est.status === 'pending').length}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">All Estimates</h2>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sq Ft</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {adminEstimates.map((estimate) => (
                  <tr key={estimate.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{estimate.customer}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{estimate.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{estimate.squareFootage}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${estimate.price.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{estimate.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        estimate.status === 'completed' ? 'bg-green-100 text-green-800' :
                        estimate.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {estimate.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          defaultValue={estimate.price}
                          className="w-20 px-2 py-1 border border-gray-300 rounded"
                          onChange={(e) => updateEstimatePrice(estimate.id, parseInt(e.target.value))}
                        />
                        <button className="text-blue-600 hover:text-blue-900">
                          <CheckCircle className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  // Customer Dashboard
  const CustomerDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-900 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Customer Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm">Welcome, {username}</span>
              <button 
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md transition-colors flex items-center space-x-1"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Your Estimates</h2>
          
          {estimates.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sq Ft</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {estimates.map((estimate) => (
                    <tr key={estimate.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{estimate.department}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{estimate.squareFootage}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${estimate.price.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{estimate.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          estimate.status === 'completed' ? 'bg-green-100 text-green-800' :
                          estimate.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {estimate.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">You don't have any estimates yet.</p>
              <button
                onClick={() => setCurrentPage('newConstruction')}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={() => setCurrentPage('newConstruction')}
                className="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
              >
                <div className="flex items-center">
                  <Building className="h-5 w-5 text-blue-600 mr-2" />
                  <span>New Construction</span>
                </div>
              </button>
              
              <button
                onClick={() => setCurrentPage('remodeling')}
                className="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
              >
                <div className="flex items-center">
                  <Hammer className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Remodeling Services</span>
                </div>
              </button>
              
              <button
                onClick={() => setCurrentPage('estimate')}
                className="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
              >
                <div className="flex items-center">
                  <Calculator className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Get New Estimate</span>
                </div>
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <Lock className="h-5 w-5 text-gray-500 mt-1 mr-2" />
                <div>
                  <p className="font-medium">DM GC PRO</p>
                  <p className="text-gray-600">REMODELING COMPANY</p>
                  <p className="text-gray-600">CGC 1538263</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <User className="h-5 w-5 text-gray-500 mt-1 mr-2" />
                <div>
                  <p className="font-medium">Contact Us</p>
                  <p className="text-gray-600">info@dmgcpro.com</p>
                  <p className="text-gray-600">(555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Render appropriate page based on current page state
  return (
    <div className="font-sans">
      <Navigation />
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'newConstruction' && <NewConstructionPage />}
      {currentPage === 'remodeling' && <RemodelingPage />}
      {currentPage === 'estimate' && <EstimatePage />}
      {currentPage === 'adminDashboard' && <AdminDashboard />}
      {currentPage === 'customerDashboard' && <CustomerDashboard />}
    </div>
  );
};

export default App;
