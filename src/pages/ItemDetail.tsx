import React from 'react';
import { Navbar } from '../components/Navbar';
import { FilterTabs } from '../components/FilterTabs';
import { Footer } from '../components/Footer';
import { AuctionSection } from '../components/AuctionSection';
import { FileText, Printer, Share2, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
const SIMILAR_ITEMS = [
{
  id: 's1',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl:
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=600',
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 's2',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl:
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600',
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 's3',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl:
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600',
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
},
{
  id: 's4',
  title: '4 Bedroom Bungalow, own compound, all ensuite',
  location: 'Kitisuru, Nairobi, Kenya',
  imageUrl:
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600',
  daysLeft: 3,
  startDate: '3rd Oct, 2024',
  endDate: '5th Oct, 2024'
}];

export function ItemDetail() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <FilterTabs />

      <main className="flex-1 max-w-[1200px] mx-auto w-full px-6 py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center text-sm font-inter text-primary mb-6">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
          <span className="hover:underline cursor-pointer">Trending Items</span>
          <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
          <span className="text-gray-500">HSE-123-0985</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          {/* Left Column - Images */}
          <div>
            <div className="w-full aspect-[4/3] bg-gray-200 rounded mb-4 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1000"
                alt="Main property view"
                className="w-full h-full object-cover" />
              
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) =>
              <div
                key={i}
                className="aspect-[4/3] bg-gray-200 rounded overflow-hidden cursor-pointer hover:opacity-80 transition-opacity border-2 border-transparent hover:border-primary">
                
                  <img
                  src={`https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=200&h=150`}
                  alt={`Thumbnail ${i}`}
                  className="w-full h-full object-cover" />
                
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-roboto font-bold text-dark mb-6 leading-tight">
              3 Bedroom Bungalow: Fully furnished, all ensuite. (HSE-123-0985)
            </h1>

            <div className="space-y-4 mb-8 font-inter text-sm text-dark">
              <div>
                <p className="text-gray-500 mb-1">Reserve Price</p>
                <p className="font-bold text-lg">
                  Kes. 13M{' '}
                  <span className="text-primary text-sm font-normal">
                    (12 Bids)
                  </span>
                </p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">Closes:</p>
                <p className="text-danger font-medium">
                  8h 13m (Sep 04, 2024 02:15 PM EAT)
                </p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">Viewing</p>
                <p className="font-medium">
                  Monday - Thursday : 08h00 - 16h00 | Friday: 08h00 - 12h00
                </p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">Location</p>
                <button
                  onClick={() => navigate('/login')}
                  className="text-primary hover:underline">
                  
                  Sign in to view
                </button>
              </div>
            </div>

            <div className="space-y-3 mt-auto">
              <button
                onClick={() => navigate('/login')}
                className="w-full bg-primary text-white py-3 rounded font-inter font-medium hover:bg-blue-700 transition-colors">
                
                Sign In to Bid
              </button>
              <button
                onClick={() => navigate('/login')}
                className="w-full bg-transparent border border-primary text-primary py-3 rounded font-inter font-medium hover:bg-blue-50 transition-colors">
                
                Sign In to Watch
              </button>
            </div>
          </div>
        </div>

        {/* Sections Below */}
        <div className="space-y-12 max-w-4xl">
          {/* Property Documents */}
          <section>
            <h2 className="text-2xl font-roboto font-bold text-dark mb-4">
              Property Documents
            </h2>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="font-inter text-dark">Land Reg</span>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-dark" />
                <button className="text-primary font-inter text-sm hover:underline">
                  (View)
                </button>
              </div>
            </div>
          </section>

          {/* Description */}
          <section>
            <h2 className="text-2xl font-roboto font-bold text-dark mb-4">
              Description
            </h2>
            <div className="bg-white/50 rounded border border-gray-200 overflow-hidden mb-6">
              <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-3 font-inter text-sm text-gray-600 bg-gray-50/50">
                  Asset ID
                </div>
                <div className="p-3 font-inter text-sm text-dark">
                  HSE-123-0985
                </div>
              </div>
              <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-3 font-inter text-sm text-gray-600 bg-gray-50/50">
                  Condition
                </div>
                <div className="p-3 font-inter text-sm text-dark">7 Years</div>
              </div>
              <div className="grid grid-cols-2">
                <div className="p-3 font-inter text-sm text-gray-600 bg-gray-50/50">
                  Auction ID
                </div>
                <div className="p-3 font-inter text-sm text-dark">GA876F</div>
              </div>
            </div>
            <p className="font-inter text-dark text-sm leading-relaxed">
              Friendly blind fate free earn gradual party cloth approve note
              pack compete summer every welcome grave steady committee sound
              roast please attend separation leaf face modest kiss corn whiten
              bring drink waste bright fine bless burst loyalty morning
              conscience bend sit ton commerce railroad cowardice than
              attractive what band title frighten we descend proof interest king
              sudden bit aloud baggage aloud loose finger lay efficient saddle
              hear dine fix sentence disgust court weave mark provide extension
              allowance flag left same bottom fence inside thorough importance
              coast hollow thirst attack apology no must represent friendship
              pour spade nowadays disgust shock department
            </p>

            <div className="flex gap-6 mt-6">
              <button className="flex flex-col items-center gap-1 text-dark hover:text-primary transition-colors">
                <Printer className="w-6 h-6" />
                <span className="font-inter text-xs">Print</span>
              </button>
              <button className="flex flex-col items-center gap-1 text-dark hover:text-primary transition-colors">
                <Share2 className="w-6 h-6" />
                <span className="font-inter text-xs">Share</span>
              </button>
            </div>
          </section>

          {/* Q & A */}
          <section>
            <h2 className="text-2xl font-roboto font-bold text-dark mb-4">
              Q & A
            </h2>
            <p className="font-inter text-sm text-dark mb-4">
              Have a question or looking to schedule an appointment?
            </p>
            <button className="bg-transparent border border-gray-300 text-dark px-6 py-2 rounded font-inter text-sm hover:bg-gray-50 transition-colors">
              Ask your question
            </button>
          </section>

          {/* Seller Information */}
          <section>
            <h2 className="text-2xl font-roboto font-bold text-dark mb-4">
              Seller Information
            </h2>
            <div className="bg-white/50 rounded border border-gray-200 overflow-hidden">
              <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-3 font-inter text-sm font-medium text-dark bg-gray-50/50">
                  Seller:
                </div>
                <div className="p-3 font-inter text-sm text-dark">
                  James Kinuthia
                </div>
              </div>
              <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-3 font-inter text-sm font-medium text-dark bg-gray-50/50">
                  Item Location:
                </div>
                <div className="p-3 font-inter text-sm text-primary hover:underline cursor-pointer">
                  Off Peponi Rd, Westlands, Nairobi
                </div>
              </div>
              <div className="grid grid-cols-2">
                <div className="p-3 font-inter text-sm font-medium text-dark bg-gray-50/50">
                  Contact:
                </div>
                <div className="p-3 font-inter text-sm text-primary hover:underline cursor-pointer">
                  +254 71234567
                </div>
              </div>
            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="text-2xl font-roboto font-bold text-dark mb-4">
              Payment
            </h2>
            <p className="font-inter text-sm text-dark mb-4 leading-relaxed">
              PAYMENT: If you are the winning bidder, you will facilitate
              payment by referring to the{' '}
              <span className="underline cursor-pointer">My Bids</span> section
              of your account.
            </p>
            <p className="font-inter text-sm text-dark leading-relaxed">
              Auctions will close on TUESDAY. Payment in full is due not later
              than six (6) full business days from the time and date of the
              close of the auction and must be made electronically via the
              payment methods are listed above.
            </p>
          </section>

          {/* Additional Information */}
          <section>
            <h2 className="text-2xl font-roboto font-bold text-dark mb-4">
              Additional Information
            </h2>
            <p className="font-inter text-sm text-dark leading-relaxed">
              First time bidding? Please review our{' '}
              <span className="text-primary hover:underline cursor-pointer">
                Terms and Conditions
              </span>
              .<br />
              For further assistance please review our{' '}
              <span className="text-primary hover:underline cursor-pointer">
                Frequently Asked Questions
              </span>
              .
            </p>
          </section>
        </div>
      </main>

      {/* Similar Items - Full width background */}
      <div className="bg-surface w-full pt-12 pb-8">
        <div className="max-w-[1400px] mx-auto">
          <AuctionSection title="Similar Items to view" items={SIMILAR_ITEMS} />
        </div>
      </div>

      <Footer />
    </div>);

}