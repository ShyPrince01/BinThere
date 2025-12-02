import { Button } from "@/components/ui/button";
import { Star, MapPin, Clock, Phone, Utensils } from "lucide-react";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-restaurant.jpg";
import bubbleTeaImage from "@/assets/bubble-tea.jpg";
import cocktailImage from "@/assets/cocktail.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1a5f3a] rounded-full flex items-center justify-center">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-[#1a5f3a]">Alice Garden</h1>
              <p className="text-xs text-gray-600">RESTAURANT</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#menu" className="text-gray-700 hover:text-[#1a5f3a] transition">Menu</a>
            <a href="#about" className="text-gray-700 hover:text-[#1a5f3a] transition">About</a>
            <a href="#gallery" className="text-gray-700 hover:text-[#1a5f3a] transition">Gallery</a>
            <a href="#contact" className="text-gray-700 hover:text-[#1a5f3a] transition">Contact</a>
            <Button className="bg-[#42b97c] hover:bg-[#359965] text-white">
              Reserve Your Table
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white mt-16">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-[#1a5f3a]/90 px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">4.3 Rating • 767 Reviews</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Escape Lagos. <br />
            Experience <span className="text-[#42b97c]">Serenity.</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-gray-200">
            Where heavenly aesthetics meet exceptional cuisine. A tranquil oasis in Ikeja GRA serving unforgettable dining experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Button className="bg-[#42b97c] hover:bg-[#359965] text-white text-lg px-8 py-6">
              Reserve Your Table →
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6">
              View Menu 🍴
            </Button>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-300">
            <Clock className="w-4 h-4" />
            <span>Open daily until 10 PM • No credit card required to reserve</span>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <p className="text-3xl font-bold text-[#1a5f3a]">₦20,000+</p>
            <p className="text-gray-600">Per Person</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <p className="text-xl font-bold text-[#1a5f3a]">Ikeja GRA</p>
            <p className="text-gray-600">57 Oduduwa Way</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50" id="about">
        <div className="container mx-auto px-4">
          <div className="text-center mb-4">
            <p className="text-[#42b97c] font-semibold">Why Choose Us</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">More Than Just a Meal</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
            Experience the perfect blend of tranquility, exquisite cuisine, and impeccable service that sets us apart.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Serene Atmosphere",
                description: "Escape the hustle of Lagos in our tranquil oasis. Heavenly aesthetics and peaceful ambiance create the perfect dining experience."
              },
              {
                title: "Exceptional Cuisine",
                description: "Our dishes deliver everything they should and more. Each plate is crafted with premium ingredients and culinary expertise."
              },
              {
                title: "Signature Drinks",
                description: "From refreshing bubble tea to expertly crafted margaritas and daiquiris, our beverage selection complements every meal perfectly."
              },
              {
                title: "Flexible Dining",
                description: "Enjoy our offerings your way with dine-in, takeaway, or no-contact delivery options. Quality service, however you prefer."
              },
              {
                title: "Prime Location",
                description: "Conveniently located at 57 Oduduwa Way in the heart of Ikeja GRA. Easy to find, impossible to forget."
              },
              {
                title: "Extended Hours",
                description: "Open daily until 10 PM, giving you plenty of time to enjoy lunch, dinner, or late evening gatherings with friends and family."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-3 text-[#1a5f3a]">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="py-20" id="menu">
        <div className="container mx-auto px-4">
          <div className="text-center mb-4">
            <p className="text-[#42b97c] font-semibold">Popular Favorites</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Signature Dishes & Drinks</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
            Discover our most-loved menu items that keep guests coming back for more.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img src={bubbleTeaImage} alt="Bubble Tea" className="w-full h-64 object-cover" />
              <div className="p-6">
                <span className="inline-block bg-[#42b97c] text-white text-xs px-3 py-1 rounded-full mb-3">Popular</span>
                <h3 className="text-2xl font-bold mb-2">Bubble Tea</h3>
                <p className="text-gray-600 mb-4">
                  Refreshing Taiwanese bubble tea with a variety of flavors and toppings. The perfect cool drink for Lagos heat.
                </p>
                <Button variant="outline" className="border-[#42b97c] text-[#42b97c] hover:bg-[#42b97c] hover:text-white">
                  See Menu
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img src={cocktailImage} alt="Cocktails" className="w-full h-64 object-cover" />
              <div className="p-6">
                <span className="inline-block bg-amber-500 text-white text-xs px-3 py-1 rounded-full mb-3">Signature</span>
                <h3 className="text-2xl font-bold mb-2">Margarita & Daiquiri</h3>
                <p className="text-gray-600 mb-4">
                  Expertly crafted cocktails that perfectly complement our fine dining experience. Classic flavors with our special twist.
                </p>
                <Button variant="outline" className="border-[#42b97c] text-[#42b97c] hover:bg-[#42b97c] hover:text-white">
                  See Menu
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { name: "Chicken Wings", desc: "Crispy & flavorful" },
              { name: "Fried Rice", desc: "Perfectly seasoned" },
              { name: "Fresh Juice", desc: "Natural & refreshing" },
              { name: "Milk Tea", desc: "Smooth & creamy" }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg text-center">
                <h4 className="font-bold mb-1">{item.name}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-[#42b97c] hover:bg-[#359965] text-white">
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-gray-50" id="gallery">
        <div className="container mx-auto px-4">
          <div className="text-center mb-4">
            <p className="text-[#42b97c] font-semibold">Gallery</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Experience the Ambiance</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
            Step inside and discover the serene beauty that awaits you.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { image: gallery1, title: "Joyful Gatherings", desc: "Creating memories with friends and family" },
              { image: gallery2, title: "Fine Dining", desc: "Exquisite presentation" },
              { image: gallery3, title: "Refreshing Drinks", desc: "Cool down in style" },
              { image: gallery4, title: "Warm Atmosphere", desc: "A welcoming space for every occasion" }
            ].map((item, index) => (
              <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg">
                <img src={item.image} alt={item.title} className="w-full h-80 object-cover transition group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{item.title}</h3>
                    <p className="text-gray-200">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="border-[#42b97c] text-[#42b97c] hover:bg-[#42b97c] hover:text-white">
              View Full Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 text-white" id="contact">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <p className="text-[#42b97c] font-semibold mb-4">Open Daily Until 10 PM</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Experience <br />Culinary Excellence?
          </h2>
          <p className="text-lg max-w-2xl mx-auto mb-8 text-gray-200">
            Book your table now and discover why Alice Garden Restaurant is Lagos's hidden oasis. Your unforgettable dining experience awaits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Button className="bg-[#42b97c] hover:bg-[#359965] text-white text-lg px-8 py-6">
              Reserve Your Table Now
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6">
              <Phone className="w-5 h-5 mr-2" />
              0909 709 9999
            </Button>
          </div>
          <p className="text-sm text-gray-300 mb-4">No Credit Card Required</p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>4.3 Rating • 767 Reviews</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>Ikeja GRA, Lagos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
