import Link from 'next/link';

const tourData = {
  title: '5-Day Serengeti & Ngorongoro Safari',
  rating: 5,
  location: 'Dar es Salaam, Tanzania',
  price: '$840.00',
  overview: 'This exclusive safari itinerary has been thoughtfully designed for Japanese travelers seeking a refined, safe, and educational exploration of Tanzania’s most iconic wildlife destinations. The journey follows the world-famous Northern Safari Circuit, combining spectacular landscapes, abundant wildlife, and comfortable accommodations selected for tranquility, hygiene, and service quality. The program emphasizes smooth logistics, punctual schedules, knowledgeable guides, well-maintained 4x4 vehicles, and balanced pacing. Ideal for first-time visitors, seniors, couples, and small groups from Japan.',
  duration: '5 to 6 hours (approx.)',
  pickup: 'Pickup offered',
  ticket: 'Mobile ticket',
  languages: 'Offered in: English and 4 more',
  mainImage: 'https://picsum.photos/id/479/800/600.jpg', 
  thumbnails: [
    'https://picsum.photos/id/200/800/800.jpg', // Tower
    'https://picsum.photos/id/700/800/800.jpg', // Minaret
    'https://picsum.photos/id/432/800/800.jpg', // Building
    'https://picsum.photos/id/237/800/800.jpg', 
  ],
  reviews: {
      averageRating: 4.8,
      totalReviews: 15,
      breakdown: [
        { stars: 5, count: 12 },
        { stars: 4, count: 2 },
        { stars: 3, count: 1 },
        { stars: 2, count: 0 },
        { stars: 1, count: 0 },
      ],
      snippets: [
        { text: 'Amazing experience! Guides were knowledgeable and accommodations comfortable.', rating: 5 },
        { text: 'Great for first-time safaris, but some drives were long.', rating: 4 },
      ],
    },
  reviewSnippet: 'Great for families with older kids - memorable and full of discovery',
  date: 'Fri, Feb 13',
  travelers: 4,
  startTime: '12:00 AM',
  whatsIncluded: {
      inclusions: [
        'All meals as specified (Breakfast, Lunch, Dinner)',
        'Private 4x4 safari vehicle with window seats',
        'Professional English-speaking guide (Japanese available on request)',
        'Airport transfers from/to Kilimanjaro International Airport (JRO)',
        'Accommodations in selected lodges/camps',
        'Park entrance fees and game drives',
        'Picnic lunches en route',
      ],
      exclusions: [
        'International flights',
        'Visas and travel insurance',
        'Tips and gratuities',
        'Personal expenses',
        'Optional activities',
      ],
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Tanzania – Arusha',
        details: 'Arrival at Kilimanjaro International Airport (JRO), welcome and transfer to Shade Safari Lodge. Evening at leisure. Meals: Dinner. Driving Time: 1 hour.',
        accommodation: 'Shade Safari Lodge',
      },
      {
        day: 2,
        title: 'Arusha – Tarangire National Park',
        details: 'Morning departure to Tarangire for game drive. Famous for elephants and baobabs. Meals: Breakfast, Lunch, Dinner. Driving Time: 3 hours.',
        accommodation: 'Bougainvillea Lodge',
      },
      {
        day: 3,
        title: 'Tarangire – Serengeti National Park',
        details: 'Drive to Serengeti with afternoon game drive. Known for vast plains and predators. Meals: Breakfast, Lunch, Dinner. Driving Time: 6–7 hours.',
        accommodation: 'Into the Wild Lodge',
      },
      {
        day: 4,
        title: 'Full Day in Serengeti National Park',
        details: 'Morning and afternoon game drives. Flexible schedule. Meals: Breakfast, Lunch, Dinner.',
        accommodation: 'Into the Wild Camp',
      },
      {
        day: 5,
        title: 'Serengeti – Ngorongoro Conservation Area',
        details: 'Drive to Ngorongoro with scenic views. Meals: Breakfast, Lunch, Dinner. Driving Time: 4–5 hours.',
        accommodation: 'Bougainvillea Lodge',
      },
      {
        day: 6,
        title: 'Departure – Airport Transfer',
        details: 'Breakfast and transfer to airport. End of services. Meals: Breakfast.',
        accommodation: null,
      },
    ],
    additionalInfo: [
      'Smooth logistics and punctual daily schedules',
      'Knowledgeable, professional safari guides (English-speaking; Japanese guide available on request)',
      'Well-maintained 4x4 safari vehicles with window seats',
      'Carefully selected lodges offering privacy, comfort, and natural surroundings',
      'Balanced pacing to avoid fatigue while maximizing wildlife encounters',
      'Not wheelchair accessible; most travelers can participate',
      'Private tour: Only your group will participate',
    ],
};

export default function DetailPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      {/* Header / Navigation - Simplified based on screenshot */}
                {/* <header className="border-b border-gray-200 px-4 py-3 md:px-8 md:py-4">

                </header> */}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:px-8 md:py-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          {/* Left: Title, Rating, Location */}
          <div className="flex-1 border-b border-gray-200 ">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {tourData.title}
            </h1>
            <div className="flex items-center gap-2 text-sm mb-2">
              {/* <div className="flex text-yellow-400">
                {'★'.repeat(tourData.rating)}
              </div>
              <span>{tourData.reviews} Review</span>
              <span className="text-gray-500">|</span> */}
              <span>{tourData.location}</span>
            </div>
            {/* <div className="flex gap-4 text-sm text-teal-600">
              <button>Share ↓</button>
              <button>♥ Add to Wishlist</button>
            </div> */}
          </div>

          {/* Right: Lowest Price Guarantee */}
          <div className="text-sm text-teal-600">Lowest Price Guarantee</div>
        </div>

        {/* Image Gallery and Booking Form */}
        <div className="flex flex-col md:flex-row gap-6 mt-6 border-b border-gray-200 ">
          {/* Image Gallery */}
          <div className="flex flex-row md:flex-col gap-2 mb-4 md:w-1/12">
            {tourData.thumbnails.map((thumb, index) => (
              <img
                key={index}
                src={thumb}
                alt={`Thumbnail ${index + 1}`}
                width={100}
                height={100}
                className="cursor-pointer hover:opacity-80 w-full max-h-[800px] md:max-h-[800px] object-contain rounded-md mx-auto"
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="relative flex-1 mb-4">
            <img
              src={tourData.mainImage}
              alt={tourData.title}
              width={800}
              height={400}
              className="w-full max-h-[500px] md:max-h-[600px] object-contain rounded-md mx-auto"
            />
            <div className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white/80 p-2 rounded-r-md cursor-pointer">
              &lt;
            </div>
            <div className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white/80 p-2 rounded-l-md cursor-pointer">
              &gt;
            </div>
          </div>

          {/* Booking Form */}
          <div className="md:w-1/3 mb-4 bg-white border border-gray-200 rounded-md p-4 shadow-sm">
            <div className="text-2xl font-bold text-gray-900 mb-1">{tourData.price}</div>
            <span className="text-sm text-gray-600">Price details</span>
            <p className="text-xs text-teal-600 mb-4">Discount rates applied for children</p>

            <form className="space-y-4">
              <select className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm">
                <option>{tourData.date}</option>
              </select>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm">
                <option>Travelers {tourData.travelers}</option>
              </select>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm">
                <option>Start time {tourData.startTime}</option>
              </select>
              <button className="w-full bg-teal-600 text-white py-3 rounded-md font-medium hover:bg-teal-700">
                Book Now
              </button>
            </form>

            <p className="text-xs text-teal-600 mt-2">Reserve Now & Pay Later</p>
            <p className="text-xs text-teal-600 mt-2">Free cancellation before 12:00 AM on Feb 12 (local time)</p>
            <p className="text-xs text-teal-600 mt-2">Secure your spot, pay nothing until Feb 10</p>
          </div>
        </div>

        {/* Info Icons Section */}
        <div className='border-b border-gray-200 my-8'>
               <div className="flex flex-wrap gap-4 mt-6 text-sm text-gray-600 ">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-teal-600">⏰</span> {tourData.duration}
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-teal-600">🚗</span> {tourData.pickup}
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-teal-600">📱</span> {tourData.ticket}
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-teal-600">💬</span> {tourData.languages}
          </div>
        </div>
        </div>

        {/* Sections – vertical stack with dividers */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
        <p className="text-gray-700 leading-relaxed mb-6">{tourData.overview}</p>
        <div className="border-t border-gray-200 pt-8"></div> {/* Viator-inspired divider */}
      </section>    

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">What&apos;s Included</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Inclusions</h3>
            <ul className="space-y-2 text-gray-700">
              {tourData.whatsIncluded.inclusions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-green-600">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
         
        </div>
        <div className="border-t border-gray-200 pt-8 mt-8"></div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Itinerary</h2>
        <ol className="space-y-6 text-gray-700">
          {tourData.itinerary.map((day, idx) => (
            <li key={idx} className="border-b border-gray-200 pb-4 last:border-b-0">
              <h3 className="text-lg font-semibold text-gray-800 mb-1">Day {day.day}: {day.title}</h3>
              <p className="mb-2">{day.details}</p>
              {day.accommodation && (
                <p className="text-sm text-gray-600">Overnight: {day.accommodation}</p>
              )}
            </li>
          ))}
        </ol>
        <div className="border-t border-gray-200 pt-8 mt-8"></div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Additional Information</h2>
        <ul className="space-y-2 text-gray-700">
          {tourData.additionalInfo.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-blue-600">•</span> {item}
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-200 pt-8 mt-8"></div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Reviews</h2>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-3xl font-bold text-gray-900">{tourData.reviews.averageRating}</span>
          <div className="flex text-yellow-400">
            {'★'.repeat(Math.floor(tourData.reviews.averageRating))} 
            {'☆'.repeat(5 - Math.floor(tourData.reviews.averageRating))}
          </div>
          <span className="text-gray-600">({tourData.reviews.totalReviews} reviews)</span>
        </div>
        <div className="grid gap-2 mb-6">
          {tourData.reviews.breakdown.map((bd, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
              <span>{bd.stars} stars</span>
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div style={{ width: `${(bd.count / tourData.reviews.totalReviews) * 100}%` }} className="h-full bg-blue-500"></div>
              </div>
              <span>{bd.count}</span>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {tourData.reviews.snippets.map((snippet, idx) => (
            <div key={idx} className="border-t border-gray-200 pt-4">
              <div className="flex text-yellow-400 mb-1">{'★'.repeat(snippet.rating)}</div>
              <p className="text-gray-700">{snippet.text}</p>
            </div>
          ))}
        </div>
      </section>
    
      </main>

    </div>
  );
}