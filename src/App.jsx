import React, { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, MapPin, Star, ChefHat, Utensils, Award, Heart } from 'lucide-react';

export default function RestaurantReservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    tableType: '',
    specialRequests: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      <nav className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <ChefHat className="w-8 h-8 text-orange-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Hungry Man</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-orange-600 transition font-medium">Home</a>
              <a href="#menu" className="text-gray-700 hover:text-orange-600 transition font-medium">Menu</a>
              <a href="#gallery" className="text-gray-700 hover:text-orange-600 transition font-medium">Gallery</a>
              <a href="#reservation" className="text-gray-700 hover:text-orange-600 transition font-medium">Reservations</a>
              <a href="#contact" className="text-gray-700 hover:text-orange-600 transition font-medium">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1920&h=1080&fit=crop" alt="Indian Restaurant" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 via-red-900/70 to-yellow-900/80"></div>
        </div>
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')"}}></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            Delicious Indian Food
          </h1>
          <p className="text-xl md:text-2xl text-yellow-100 mb-8 drop-shadow-lg font-light">
            Taste the Real Flavors of India
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#reservation" className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-full font-semibold hover:from-orange-700 hover:to-red-700 transition transform hover:scale-105 shadow-2xl">
              Book Your Table
            </a>
            <a href="#menu" className="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-orange-600 transition transform hover:scale-105">
              Explore Menu
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-orange-50 to-yellow-50 transform hover:scale-105 transition border-2 border-orange-200">
              <Award className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Award Winning</h3>
              <p className="text-gray-600">Best Indian Restaurant 2024</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-orange-50 to-yellow-50 transform hover:scale-105 transition border-2 border-orange-200">
              <ChefHat className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Expert Chefs</h3>
              <p className="text-gray-600">Traditional home-style cooking</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-orange-50 to-yellow-50 transform hover:scale-105 transition border-2 border-orange-200">
              <Heart className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Fresh & Tasty</h3>
              <p className="text-gray-600">Made with fresh ingredients daily</p>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="py-20 px-4 relative overflow-hidden bg-gradient-to-b from-white to-orange-50">
        <div className="absolute inset-0 opacity-5">
          <img src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1920&h=1080&fit=crop" alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <Utensils className="w-12 h-12 text-orange-600 mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Special Dishes</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Enjoy the delicious taste of India's best food
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Butter Naan', price: '₹120', desc: 'Soft butter naan fresh from tandoor', rating: 5, image: '/Naan.png' },
              { name: 'Dal Makhni', price: '₹280', desc: 'Creamy dal with butter and spices', rating: 5, image: '/Dal-Makhni.jpeg' },
              { name: 'Chicken Biryani', price: '₹350', desc: 'Tasty rice with chicken and masala', rating: 5, image: '/Bityani.jpg' },
              { name: 'Paneer Tikka', price: '₹250', desc: 'Grilled cottage cheese with spices', rating: 5, imageId: '1567188040759-fb8a883dc6d8' },
              { name: 'Butter Chicken', price: '₹380', desc: 'Creamy tomato curry with tender chicken', rating: 5, imageId: '1603894584373-5ac82b2ae398' },
              { name: 'Chole Bhature', price: '₹180', desc: 'Spicy chickpeas with fried bread', rating: 5, imageId: '1585937421612-70a008356fbe' }
            ].map((dish, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2 group border-2 border-orange-100">
                <div className="relative h-64 overflow-hidden">
                  <img src={dish.image || `https://images.unsplash.com/photo-${dish.imageId}?w=800&h=600&fit=crop`} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">{dish.name}</h3>
                    <span className="text-orange-600 font-bold text-xl">{dish.price}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{dish.desc}</p>
                  <div className="flex">
                    {[...Array(dish.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 px-4 bg-gradient-to-br from-orange-900 to-red-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Food Gallery</h2>
            <p className="text-orange-200 max-w-2xl mx-auto text-lg">
              See our tasty food photos
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'photo-1585937421612-70a008356fbe',
              'photo-1596797038530-2c107229654b',
              'photo-1565557623262-b51c2513a641',
              'photo-1603894584373-5ac82b2ae398',
              'photo-1574484284002-952d92456975',
              'photo-1567188040759-fb8a883dc6d8',
              'photo-1601050690597-df0568f70950',
              'photo-1563379091339-03b21ab4a4f8'
            ].map((id, idx) => (
              <div key={idx} className="relative h-64 overflow-hidden rounded-lg group cursor-pointer border-2 border-orange-300">
                <img 
                  src={`https://images.unsplash.com/${id}?w=600&h=600&fit=crop`} 
                  alt={`Gallery ${idx + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-600/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reservation" className="py-20 px-4 relative overflow-hidden bg-white">
        <div className="absolute inset-0 opacity-5">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop" alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <Calendar className="w-12 h-12 text-orange-600 mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Book Your Table</h2>
            <p className="text-gray-600 text-lg">Come and enjoy delicious food with family</p>
          </div>

          {submitted && (
            <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4 mb-6 text-center">
              <p className="text-green-800 font-semibold">🎉 Your booking is confirmed! We will call you soon.</p>
            </div>
          )}

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl shadow-2xl p-8 border-2 border-orange-200">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Number of Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition appearance-none bg-white"
                  >
                    {[1,2,3,4,5,6,7,8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition appearance-none bg-white"
                  >
                    <option value="">Select a time</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="13:30">1:30 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                    <option value="21:30">9:30 PM</option>
                    <option value="22:00">10:00 PM</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">Select Table Type</label>
              <select
                name="tableType"
                value={formData.tableType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition appearance-none bg-white"
              >
                <option value="">Choose your table</option>
                <option value="window">Window Side Table</option>
                <option value="corner">Corner Table</option>
                <option value="center">Center Hall Table</option>
                <option value="private">Private Dining Room</option>
                <option value="outdoor">Outdoor Seating</option>
                <option value="family">Family Table (Large)</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">Special Requests (Optional)</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 rounded-lg border-2 border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition bg-white"
                placeholder="Dietary restrictions, celebrations, seating preferences..."
              ></textarea>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition transform hover:scale-105 shadow-lg text-lg"
            >
              Confirm Reservation
            </button>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&h=1080&fit=crop" alt="Restaurant ambiance" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-900/95 to-red-900/95"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl border-2 border-orange-300">
              <MapPin className="w-12 h-12 text-orange-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 text-white">Location</h3>
              <p className="text-orange-100">123 Spice Street<br />Mumbai, Maharashtra 400001</p>
            </div>
            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl border-2 border-orange-300">
              <Phone className="w-12 h-12 text-orange-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 text-white">Phone</h3>
              <p className="text-orange-100">+91 98765 43210<br />Open Daily: 12PM - 11PM</p>
            </div>
            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl border-2 border-orange-300">
              <Mail className="w-12 h-12 text-orange-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 text-white">Email</h3>
              <p className="text-orange-100">info@hungryman.com<br />reservations@hungryman.com</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-orange-900 to-red-900 text-white py-8 px-4 border-t-4 border-yellow-500">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <ChefHat className="w-6 h-6 text-yellow-400" />
            <span className="text-xl font-bold">Hungry Man</span>
          </div>
          <p className="text-orange-200">© 2025 Hungry Man. All rights reserved. Namaste! 🙏</p>
        </div>
      </footer>
    </div>
  );
}