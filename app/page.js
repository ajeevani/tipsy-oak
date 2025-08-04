'use client';
import { useState, useEffect } from 'react';
import Header from '../components/Header';

export default function HomePage() {
  const [isIntroDone, setIsIntroDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsIntroDone(true), 4200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {!isIntroDone && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50">
          <h1 className="splash-heading fade-in">Tipsy Oak</h1>
          <p className="splash-subtext fade-in-delayed">Welcome to Tipsy Oak Liquor's</p>
        </div>
      )}

      {isIntroDone && (
        <main className="fade-in">
          <Header />
          <section className="px-6 pt-24" id="home">
            <h2 className="text-3xl font-bold mb-10 text-center" id="products">Our Products</h2>
            <div>
              <h3 className="text-2xl font-semibold mb-6">Liquor</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Product 1: Jack Daniel's */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/543725/pexels-photo-543725.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" 
                    alt="Jack Daniel's Old No. 7 Whiskey" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  {/* Hover overlay (desktop) */}
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">Jack Daniel’s Old No.7</h4>
                    <p className="text-sm text-gray-700 mt-1">Tennessee Whiskey – 1L, 40% ABV</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$29.99</p>
                  </div>
                  {/* Visible details (mobile) */}
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">Jack Daniel’s Old No.7</div>
                    <div className="text-sm text-gray-600">Tennessee Whiskey – 1L, 40% ABV</div>
                    <div className="mt-1 text-red-600 font-bold">$29.99</div>
                  </div>
                </div>
                {/* Product 2: Johnnie Walker Black Label */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/18702214/pexels-photo-18702214.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" 
                    alt="Johnnie Walker Black Label Scotch" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">Johnnie Walker Black Label</h4>
                    <p className="text-sm text-gray-700 mt-1">12-Year Blended Scotch – 750ml</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$42.99</p>
                  </div>
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">Johnnie Walker Black Label</div>
                    <div className="text-sm text-gray-600">12-Year Blended Scotch – 750ml</div>
                    <div className="mt-1 text-red-600 font-bold">$42.99</div>
                  </div>
                </div>
                {/* Product 3: Grey Goose Vodka */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://cdn.pixabay.com/photo/2014/09/27/15/27/grey-goose-vodka-463777_1280.jpg" 
                    alt="Grey Goose Vodka 750ml" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">Grey Goose Vodka</h4>
                    <p className="text-sm text-gray-700 mt-1">Premium French Vodka – 750ml</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$36.99</p>
                  </div>
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">Grey Goose Vodka</div>
                    <div className="text-sm text-gray-600">Premium French Vodka – 750ml</div>
                    <div className="mt-1 text-red-600 font-bold">$36.99</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cigars Category */}
            <div className="mb-16">
              <h3 className="text-2xl font-semibold mb-6">Cigars</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Product 1: Cigar Sampler Box */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/1637114/pexels-photo-1637114.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" 
                    alt="Cuban Cigar Sampler Box" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">Premium Cigar Sampler</h4>
                    <p className="text-sm text-gray-700 mt-1">Assorted Cuban Cigars (Humidor Box)</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$199.00</p>
                  </div>
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">Premium Cigar Sampler</div>
                    <div className="text-sm text-gray-600">Assorted Cuban Cigars (Humidor Box)</div>
                    <div className="mt-1 text-red-600 font-bold">$199.00</div>
                  </div>
                </div>
                {/* Product 2: Cohiba Robusto Single */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/15387/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=750&w=1260" 
                    alt="Cohiba Robusto Cigar" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">Cohiba Robusto (Single)</h4>
                    <p className="text-sm text-gray-700 mt-1">Handmade Cuban Cigar – Medium-Full</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$29.99</p>
                  </div>
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">Cohiba Robusto (Single)</div>
                    <div className="text-sm text-gray-600">Handmade Cuban Cigar – Medium-Full</div>
                    <div className="mt-1 text-red-600 font-bold">$29.99</div>
                  </div>
                </div>
                {/* Product 3: Ramon Allones Box of 10 */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6f/Ramon_Allones_898_cigars_from_Cuba_-_20051019.jpg" 
                    alt="Ramon Allones 898 Cigars" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">Ramon Allones 898 (Box)</h4>
                    <p className="text-sm text-gray-700 mt-1">Vintage Cuban Cigars – Box of 10</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$349.00</p>
                  </div>
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">Ramon Allones 898 (Box)</div>
                    <div className="text-sm text-gray-600">Vintage Cuban Cigars – Box of 10</div>
                    <div className="mt-1 text-red-600 font-bold">$349.00</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vapes Category */}
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-6">Vapes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Product 1: GeekVape Aegis Mod */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/3545426/pexels-photo-3545426.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" 
                    alt="GeekVape Aegis Vape Mod" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">GeekVape Aegis Mod</h4>
                    <p className="text-sm text-gray-700 mt-1">Durable 200W Vape Mod (Battery not included)</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$59.99</p>
                  </div>
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">GeekVape Aegis Mod</div>
                    <div className="text-sm text-gray-600">Durable 200W Vape Mod (No Battery)</div>
                    <div className="mt-1 text-red-600 font-bold">$59.99</div>
                  </div>
                </div>
                {/* Product 2: Silver Vape Pen Kit */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://cdn.pixabay.com/photo/2021/07/10/07/20/vape-6400816_1280.jpg" 
                    alt="Silver Vape Pen Starter Kit" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">Silver Vape Starter Kit</h4>
                    <p className="text-sm text-gray-700 mt-1">Compact 40W Vape Pen + Tank (Starter Kit)</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$45.00</p>
                  </div>
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">Silver Vape Starter Kit</div>
                    <div className="text-sm text-gray-600">Compact 40W Vape Pen + Tank</div>
                    <div className="mt-1 text-red-600 font-bold">$45.00</div>
                  </div>
                </div>
                {/* Product 3: E-Cig Variety Pack */}
                <div className="relative bg-white rounded-lg overflow-hidden shadow-md group hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://cdn.pixabay.com/photo/2018/07/31/23/24/ecigarette-3576177_1280.jpg" 
                    alt="Assorted E-Cigarette Devices" 
                    className="w-full object-cover aspect-[3/4]" 
                  />
                  <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 
                                  opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:opacity-0">
                    <h4 className="text-lg font-semibold text-gray-800">E-Cigarette Variety Pack</h4>
                    <p className="text-sm text-gray-700 mt-1">Assorted Disposable Vapes (Pack of 5)</p>
                    <p className="mt-2 text-red-600 font-bold text-lg">$49.99</p>
                  </div>
                  <div className="md:hidden p-4 text-center">
                    <div className="text-lg font-semibold text-gray-800">E-Cigarette Variety Pack</div>
                    <div className="text-sm text-gray-600">Assorted Disposable Vapes (5 Pack)</div>
                    <div className="mt-1 text-red-600 font-bold">$49.99</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="px-6 py-16 bg-white">
            <h2 className="text-3xl font-bold mb-8 text-center">Contact Us</h2>
            <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-12">
              {/* Contact Info */}
              <div className="md:w-1/2 text-gray-800">
                <p className="text-xl font-semibold">Tipsy Oak Liquor's</p>
                <p className="mt-3"><span className="font-medium">Phone:</span> (123) 456-7890</p>
                <p><span className="font-medium">Email:</span> <a href="mailto:contact@tipsyoak.com" className="text-red-600 hover:underline">contact@tipsyoakliquors.com</a></p>
                <p><span className="font-medium">Business Hours:</span> Mon-Fri 9am – 9pm<br/>Sat-Sun 10am – 6pm</p>
              </div>
              {/* Google Maps Embed */}
              <div className="md:w-1/2">
                <iframe 
                  src="https://maps.google.com/maps?q=TIPSY%20OAK%20LIQUOR'S&output=embed" 
                  className="w-full h-64 rounded-lg border-0"
                  allowFullScreen="" 
                  loading="lazy">
                </iframe>
              </div>
            </div>
          </section>
        </main>
      )}
    </>
  );
}