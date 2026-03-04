"use client";

import { useState } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ImageWithFallback } from '@/components/figma/ImageWithFallback';
import {
  Clock, Users, MapPin, Calendar, Check, Star,
  ChevronRight, Mail, Phone, Camera, Tent, Utensils,
  Heart,
  Share2
} from 'lucide-react';
import { HeroSection } from '@/components/HeroSection';
import BookingModal from '@/components/BookingModal';

const safariPackages = [
  {
    id: 'serengeti-5-day',
    title: '5-Day Serengeti & Ngorongoro Safari',
    duration: '5 Days / 4 Nights',
    destinations: 'Arusha – Tarangire National Park – Serengeti National Park – Ngorongoro Conservation Area',
    price: '$2,450',
    rating: 4.9,
    reviews: 127,
    image: 'https://images.unsplash.com/photo-1681139504760-4c17f2c8b380?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMHNhZmFyaSUyMHdpbGRsaWZlfGVufDF8fHx8MTc2MjU5MzI2OHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Experience the best of Tanzania wildlife in this 5-day adventure through Serengeti and Ngorongoro Crater.',
    highlights: [
      'Witness the Great Migration (seasonal)',
      'Big Five game viewing',
      'Ngorongoro Crater descent',
      'Olduvai Gorge visit',
      'Professional safari guide'
    ]
  },
  {
    id: 'northern-circuit-7-day',
    title: '7-Day Northern Circuit Safari',
    duration: '7 Days / 6 Nights',
    destinations: 'Arusha – Tarangire National Park – Serengeti National Park – Ngorongoro Conservation Area',
    price: '$3,280',
    rating: 5.0,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1689479665582-51d0c25215b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJlbmdldGklMjBsaW9uc3xlbnwxfHx8fDE3NjI1OTk1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Comprehensive tour of Tanzania\'s northern parks including Serengeti, Ngorongoro, Tarangire, and Lake Manyara.',
    highlights: [
      'Visit 4 national parks',
      'Tree-climbing lions at Manyara',
      'Elephant herds at Tarangire',
      'Serengeti game drives',
      'Cultural Maasai village visit'
    ]
  },
  {
    id: 'budget-safari-4-day',
    title: '4-Day Budget Safari Adventure',
    destinations: 'Arusha – Tarangire National Park – Serengeti National Park – Ngorongoro Conservation Area',
    duration: '4 Days / 3 Nights',
    price: '$1,650',
    rating: 4.7,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1586584535372-2ec07cdb83ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZWxlcGhhbnRzfGVufDF8fHx8MTc2MjU5OTUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Affordable safari covering Tarangire, Ngorongoro, and Lake Manyara for budget-conscious travelers.',
    highlights: [
      'Value for money',
      'Camping experience',
      '3 national parks',
      'Expert guide included',
      'All meals provided'
    ]
  },
];

export default function WildlifeSafariPage() {
  const [isBookingOpen, setBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<{ name: string, amount: string } | null>(null);

  const handleBookingOpen = (safariPackage: { name: string, amount: string }) => {
    setSelectedPackage(safariPackage);
    setBookingOpen(true);
  };

  return (
    <>
      <div className="w-full">
        {/* Hero Section */}
        <HeroSection
          title="Wildlife Safari Packages"
          description="Embark on unforgettable wildlife adventures across Tanzania's iconic national parks"
          image="https://images.unsplash.com/photo-1695367255234-2cb7fbc6425b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBqZWVwJTIwdGFuemFuaWF8ZW58MXx8fHwxNzYyNTk5NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          ctaText="Plan Your Safari"
          ctaLink="/inquire"
        />

        {/* Safari Packages */}
        <section className="py-12 md:py-20 px-4 bg-white">
          <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-[32px] sm:text-[40px] text-[#333333] mb-4">
                Our <span className="text-[#1f751f]">Safari Packages</span>
              </h2>
              <div className="h-[5px] w-[100px] bg-[#686868] rounded-[30px] mx-auto mb-6" />
              <p className="text-[16px] sm:text-[18px] text-[#686868] max-w-[800px] mx-auto">
                Carefully crafted safari experiences designed to showcase the best of Tanzania's wildlife
              </p>
            </div>
            <div className="min-h-screen"> {/* Light background for contrast, optional */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row gap-6 lg:gap-8">
                  {/* Filter Sidebar - Small, vertical on left for desktop, top for mobile */}
                  <aside className="w-full md:w-64 flex-shrink-0 bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

                    {/* Duration Filter */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Duration</h4>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          3-5 Days
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" checked />
                          6-8 Days
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          9+ Days
                        </label>
                      </div>
                    </div>

                    {/* Price Range Filter */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Price per Person</h4>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          Under $1,000
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          $1,000 - $2,000
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          Over $2,000
                        </label>
                      </div>
                    </div>

                    {/* Destinations Filter */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Destinations</h4>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" checked />
                          Serengeti
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          Ngorongoro
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          Tarangire
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          Arusha
                        </label>
                      </div>
                    </div>

                    {/* Other Filters - Add more as needed (e.g., Group Type, Inclusions) */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Tour Type</h4>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          Private
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" />
                          Group
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="h-4 w-4 text-green-600 border-gray-300 rounded" checked />
                          Luxury
                        </label>
                      </div>
                    </div>

                    {/* Apply Button */}
                    <button className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                      Apply Filters
                    </button>
                  </aside>

                  {/* Cards Section */}
                  <div className="flex-1 space-y-4">
                    {safariPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                      >
                        <div className="flex flex-col sm:flex-row">
                          {/* Image - Small, with padding so it doesn't touch walls */}
                          <div className="relative flex-shrink-0 w-full sm:w-48 h-32 sm:h-auto p-3 sm:p-0">
                            <img
                              src={pkg.image}
                              alt={pkg.title}
                              className="w-full h-full object-cover rounded-lg sm:rounded-none sm:rounded-l-xl"
                            />
                            {/* Duration Badge - Top-left, like a label */}
                            <div className="absolute top-5 left-5 bg-white/90 px-2 py-1 rounded-md text-xs font-medium text-gray-800 shadow-sm">
                              {pkg.duration}
                            </div>
                          </div>

                          {/* Content */}
                          <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
                            <div>
                              <Link 
                                href="/safaris/wildlife/packages">
                                <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1">
                                {pkg.title}
                              </h3>
                              </Link>
                          
                              {/* <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                {pkg.destinations}
                              </p> */}
                              <p className="text-xs text-gray-500 mb-4 line-clamp-2">
                                {pkg.description}
                              </p>
                            </div>

                            {/* Price Section - Mimicking Kayak's stacked deals with lines */}
                            <div className="border-t border-gray-200 pt-3 mt-3">
                              <div className="space-y-2 text-sm">
                                {/* Best/Featured Price - Bold */}
                                <div className="flex justify-between items-center font-medium">
                                  <span className="text-gray-700">Duration</span>
                                  <span className="text-gray-900">{pkg.duration}</span>
                                </div>
                            
                               
                              </div>
                            </div>
                          </div>

                          {/* CTA - Right-aligned on desktop */}
                          <div className="p-4 sm:p-5 border-t sm:border-t-0 sm:border-l border-gray-200  items-center space-y-8 justify-center">
                            <div className='mt-12 px-6 font-bold text-xl'>
                              {pkg.price}
                            </div>
                            <button
                              onClick={() => handleBookingOpen({ name: pkg.title, amount: pkg.price })}
                              className="bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors w-full sm:w-auto"
                            >
                              View Deal
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>




          </div>
        </section>

        {/* What's Included */}
        <section className="py-12 md:py-20 px-4 bg-gradient-to-r from-[rgba(31,117,31,0.04)] to-[rgba(31,117,31,0.04)]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-[32px] sm:text-[40px] text-[#333333] mb-4">
                What's <span className="text-[#1f751f]">Included</span>
              </h2>
              <div className="h-[5px] w-[100px] bg-[#686868] rounded-[30px] mx-auto" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-white rounded-[15px] p-6 text-center shadow-md">
                <div className="bg-[#1f751f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="text-[#1f751f]" size={32} />
                </div>
                <h3 className="text-[20px] text-[#333333] mb-2">Game Drives</h3>
                <p className="text-[15px] text-[#686868]">Daily game drives in 4x4 safari vehicles with pop-up roofs</p>
              </div>

              <div className="bg-white rounded-[15px] p-6 text-center shadow-md">
                <div className="bg-[#1f751f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Tent className="text-[#1f751f]" size={32} />
                </div>
                <h3 className="text-[20px] text-[#333333] mb-2">Accommodation</h3>
                <p className="text-[15px] text-[#686868]">Comfortable lodges or tented camps in prime locations</p>
              </div>

              <div className="bg-white rounded-[15px] p-6 text-center shadow-md">
                <div className="bg-[#1f751f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Utensils className="text-[#1f751f]" size={32} />
                </div>
                <h3 className="text-[20px] text-[#333333] mb-2">All Meals</h3>
                <p className="text-[15px] text-[#686868]">Full board meals throughout the safari</p>
              </div>

              <div className="bg-white rounded-[15px] p-6 text-center shadow-md">
                <div className="bg-[#1f751f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-[#1f751f]" size={32} />
                </div>
                <h3 className="text-[20px] text-[#333333] mb-2">Expert Guides</h3>
                <p className="text-[15px] text-[#686868]">Professional safari guides with extensive wildlife knowledge</p>
              </div>

              <div className="bg-white rounded-[15px] p-6 text-center shadow-md">
                <div className="bg-[#1f751f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-[#1f751f]" size={32} />
                </div>
                <h3 className="text-[20px] text-[#333333] mb-2">Park Fees</h3>
                <p className="text-[15px] text-[#686868]">All national park entrance and conservation fees</p>
              </div>

              <div className="bg-white rounded-[15px] p-6 text-center shadow-md">
                <div className="bg-[#1f751f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="text-[#1f751f]" size={32} />
                </div>
                <h3 className="text-[20px] text-[#333333] mb-2">Airport Transfers</h3>
                <p className="text-[15px] text-[#686868]">Pick-up and drop-off at Arusha or Kilimanjaro airport</p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setBookingOpen(false)}
        safariPackage={selectedPackage}
      />
    </>
  );
}