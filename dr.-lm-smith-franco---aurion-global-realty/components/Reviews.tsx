
import React from 'react';

const reviews = [
  {
    author: "Robert Sterling",
    rating: 5,
    text: "Dr. Smith-Franco provided exceptional guidance on our Land Trust. The privacy level we achieved for our primary residence in Southlake is exactly what we needed.",
    date: "2 months ago",
    avatar: "https://picsum.photos/100/100?random=1"
  },
  {
    author: "Monica Rodriguez",
    rating: 5,
    text: "The most professional brokerage experience I've had in Dallas. AUMF Aurion Global Realty knows the market inside and out. Sold our property for 15% above asking.",
    date: "3 weeks ago",
    avatar: "https://picsum.photos/100/100?random=2"
  },
  {
    author: "Jameson Park Capital",
    rating: 5,
    text: "High-level asset protection. The Land Trust Alliance framework is solid. Dr. Franco is a brilliant strategist and a true professional.",
    date: "1 month ago",
    avatar: "https://picsum.photos/100/100?random=3"
  }
];

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 space-y-4 md:space-y-0">
          <div>
            <h2 className="serif text-4xl font-bold mb-2">Google Reviews</h2>
            <div className="flex items-center text-amber-500 space-x-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
              ))}
              <span className="text-white font-bold ml-2">5.0</span>
              <span className="text-gray-400 text-sm ml-2">(48 Reviews)</span>
            </div>
          </div>
          <a href="#" className="flex items-center space-x-2 bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            <span>Write a Review</span>
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="card-glass p-8 rounded-2xl relative">
              <div className="flex items-center space-x-4 mb-6">
                <img src={r.avatar} alt={r.author} className="w-12 h-12 rounded-full border border-amber-500" />
                <div>
                  <h4 className="font-bold text-lg">{r.author}</h4>
                  <p className="text-gray-500 text-sm">{r.date}</p>
                </div>
              </div>
              <div className="flex text-amber-500 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                ))}
              </div>
              <p className="text-gray-300 italic leading-relaxed">"{r.text}"</p>
              <div className="absolute top-4 right-8 opacity-10">
                <svg className="w-12 h-12 fill-amber-500" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V13C14.017 13.5523 13.5693 14 13.017 14H12.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H8.017C6.91243 8 6.017 8.89543 6.017 10V13C6.017 13.5523 5.5693 14 5.017 14H4.017V21H6.017Z"></path></svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
