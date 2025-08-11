import React, { useState, useEffect } from 'react';
import { useLocationStore } from '@store/locationStore';
import LocationItem from "@hoc/LocationItem"
const Locations = ({ onClose, title = 'List of Locations', totalLocations = 27, supervisedLocations = 27 }) => {
  // const [locations, setLocations] = useState([]);
  const [error, setError] = useState(null);
  // const [loading, setLoading] = useState(true); // Add loading state
  const {locations, loading} = useLocationStore();

  // Fetch locations data from the API
  
  return (
    <div className="p-4 rounded-lg">
      {loading ? (
        <div className="flex justify-center col-span-3">
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"
            />
            <p className="text-gray-500">Loading...</p>
          </div>
        </div>
      ) : (
        <>
          {error && <p className="text-red-500 mb-4">Error: {error}</p>}
          <div className="space-y-0 grid grid-cols-3 gap-4">
            {locations.length > 0 ? (
              locations.map((loc) => (
                <div key={loc.id} className="bg-white w-full border border-gray-300">
                  <LocationItem
                    title={loc.name}
                    id={loc.id}
                    location={loc.location}
                  />
                </div>
              ))
            ) : (
              !error && <p className="text-gray-500 col-span-3">No locations available.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Locations;