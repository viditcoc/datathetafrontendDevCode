// src/hooks/useFetchMultipleReactorItemData.js
import { useState, useEffect } from "react";
import useFetchReactorItemData from "./useFetchMultipleReactorItemData";

const useFetchMultipleReactorItemData = (itemIds) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Call useFetchReactorItemData for each item_id
  const fetchResults = itemIds.map((itemId) => useFetchReactorItemData(itemId));

  useEffect(() => {
    if (!itemIds || itemIds.length === 0) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    let hasError = false;
    const fetchedData = [];

    fetchResults.forEach((result, index) => {
      const { data, error, loading: itemLoading } = result;
      if (error) {
        hasError = true;
        setError(`Error fetching data for item ${itemIds[index]}: ${error}`);
      }
      if (data && !itemLoading) {
        fetchedData.push({
          item_id: itemIds[index],
          data,
        });
      }
    });

     
    const allDone = fetchResults.every((result) => !result.loading);

    if (allDone) {
      setResults(fetchedData);
      setLoading(false);
      if (hasError) {
        setError("Some items failed to fetch data.");
      }
    }
  }, [fetchResults, itemIds]);

  return { results, loading, error };
};

export default useFetchMultipleReactorItemData;