// app/airbnb/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "airbnb",
  title: "Airbnb — Hassan",
  listings: [
    {
      img: "https://images.unsplash.com/photo-1560184897-ae75f4184934?auto=format&fit=crop&w=800&q=80",
      title: "Hassan's Cozy Apartment",
      location: "Lahore, Pakistan",
      price: "$45/night"
    },
    {
      img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
      title: "Hassan's Luxury Villa",
      location: "Islamabad, Pakistan",
      price: "$120/night"
    },
    {
      img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      title: "Hassan's Mountain Cabin",
      location: "Murree, Pakistan",
      price: "$80/night"
    }
  ]
};

const Header: React.FC = () => (
  <header className="flex justify-between items-center px-8 py-4 border-b sticky top-0 bg-white z-50">
    <h1 className="text-2xl font-bold text-pink-600">Airbnb Hassan</h1>
    <input
      type="text"
      placeholder="Search by Hassan's homes..."
      className="px-4 py-2 border rounded-full w-1/2"
    />
    <div className="flex gap-4 items-center">
      <span>🌐</span>
      <span>💬</span>
      <span>👤</span>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <div
    className="h-[60vh] bg-cover bg-center flex items-center justify-center text-white"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80')"
    }}
  >
    <div className="bg-black/60 p-10 rounded-xl text-center">
      <h2 className="text-4xl font-bold mb-4">Explore Hassan's Stays</h2>
      <p className="mb-6">Book unique places to stay and travel with Hassan</p>
      <button className="bg-pink-600 text-white px-6 py-3 rounded-full font-bold">
        Start Your Journey
      </button>
    </div>
  </div>
);

const ListingCard: React.FC<{
  img: string;
  title: string;
  location: string;
  price: string;
}> = ({ img, title, location, price }) => (
  <div className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition">
    <img src={img} alt={title} className="w-full h-48 object-cover" />
    <div className="p-4">
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-gray-500">{location}</p>
      <p className="mt-2 font-bold">{price}</p>
    </div>
  </div>
);

const Listings: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <main className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {config.listings.map((listing, i) => (
      <ListingCard key={i} {...listing} />
    ))}
  </main>
);

const Footer: React.FC = () => (
  <footer className="bg-gray-100 text-center py-6 text-sm">
    © {new Date().getFullYear()} Airbnb Hassan
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <Listings config={config} />
      <Footer />
    </div>
  );
}
