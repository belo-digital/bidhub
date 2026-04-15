import React, { useState } from 'react';
const TABS = [
'All',
'Categories',
'Location Search',
'New Listing',
'Closing Today'];

export function FilterTabs() {
  const [activeTab, setActiveTab] = useState('All');
  return (
    <div className="w-full bg-white border-b border-gray-200 overflow-x-auto scrollbar-hide">
      <div className="flex items-center px-6 md:px-12 min-w-max">
        {TABS.map((tab) =>
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`relative px-6 py-4 font-inter font-medium text-sm transition-colors ${activeTab === tab ? 'text-primary' : 'text-gray-500 hover:text-dark'}`}>
          
            {tab}
            {activeTab === tab &&
          <div className="absolute bottom-0 left-0 w-full h-[3px] bg-primary rounded-t-md" />
          }
          </button>
        )}
      </div>
    </div>);

}