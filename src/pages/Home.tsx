import React from 'react';
import { Navbar } from '../components/Navbar';
import { FilterTabs } from '../components/FilterTabs';
import { HeroBanner } from '../components/HeroBanner';
import { AuctionSection } from '../components/AuctionSection';
import { PromoBanner } from '../components/PromoBanner';
import { Footer } from '../components/Footer';
const PROPERTY_IMAGES = [
'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=600',
'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600',
'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600',
'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600',
'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600',
'https://images.unsplash.com/photo-1506526611382-379e9b015b63?auto=format&fit=crop&q=80&w=600',
'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600',
'https://images.unsplash.com/photo-1579929286208-8e62f01f4142?auto=format&fit=crop&q=80&w=600'];

const TRENDING_ITEMS = [
{
  id: 't1',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[0],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 't2',
  title: '3 Bedroom Apartment with garden view',
  location: 'Lavington, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[1],
  daysLeft: 5,
  startDate: '5th Oct, 2024',
  endDate: '10th Oct, 2024'
},
{
  id: 't3',
  title: 'Commercial Office Space, 2 floors',
  location: 'Westlands, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[2],
  daysLeft: 2,
  startDate: '1st Oct, 2024',
  endDate: '4th Oct, 2024'
},
{
  id: 't4',
  title: '5 Bedroom Villa with swimming pool',
  location: 'Karen, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[3],
  daysLeft: 7,
  startDate: '8th Oct, 2024',
  endDate: '15th Oct, 2024'
}];

const UPCOMING_ITEMS = [
{
  id: 'u1',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[4],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 'u2',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[1],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 'u3',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[2],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 'u4',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[3],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
}];

const ENDING_SOON_ITEMS = [
{
  id: 'e1',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[4],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 'e2',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[1],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 'e3',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[2],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 'e4',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[3],
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
}];

const SAVED_ITEMS = [
{
  id: 's1',
  title: '2 Bedroom Apartment, fully furnished',
  location: 'Kilimani, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[5],
  daysLeft: 4,
  startDate: '6th Oct, 2024',
  endDate: '10th Oct, 2024'
},
{
  id: 's2',
  title: 'Warehouse Space, 5000 sqft',
  location: 'Industrial Area, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[6],
  daysLeft: 6,
  startDate: '7th Oct, 2024',
  endDate: '13th Oct, 2024'
},
{
  id: 's3',
  title: '2019 Toyota Land Cruiser Prado TX',
  location: 'Mombasa, Kenya',
  imageUrl: PROPERTY_IMAGES[7],
  daysLeft: 1,
  startDate: '2nd Oct, 2024',
  endDate: '3rd Oct, 2024'
},
{
  id: 's4',
  title: '3 Bedroom Penthouse with rooftop',
  location: 'Riverside, Nairobi, Kenya',
  imageUrl: PROPERTY_IMAGES[0],
  daysLeft: 5,
  startDate: '5th Oct, 2024',
  endDate: '10th Oct, 2024'
}];

export function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <FilterTabs />

      <main className="flex-1">
        <HeroBanner />

        <AuctionSection title="Trending Items" items={TRENDING_ITEMS} />

        <PromoBanner
          title="Find Your Dream Property"
          subtitle="Discover exclusive real estate listings across Kenya at unbeatable auction prices."
          buttonText="Browse Properties"
          align="center" />
        

        <AuctionSection title="Upcoming Auctions" items={UPCOMING_ITEMS} />

        <PromoBanner
          title="Bid Smart, Win Big"
          subtitle="Join thousands of buyers securing premium vehicles and equipment daily."
          buttonText="Register Now"
          align="left" />
        

        <AuctionSection title="Ending Soon" items={ENDING_SOON_ITEMS} />

        <AuctionSection title="Saved for Later" items={SAVED_ITEMS} />
      </main>

      <Footer />
    </div>);

}