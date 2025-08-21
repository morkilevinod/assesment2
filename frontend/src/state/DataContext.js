import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [totalPages, setTotalPages] = useState(0);

  const fetchItems = useCallback(async (search, pageNumber, perPage) => {
    const res = await fetch(`http://localhost:4001/api/items?perPage=${perPage}&pageNumber=${pageNumber}&q=${search}`);
    const json = await res.json();
    setItems(json.data);
    setTotalPages(json.totalPages);
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems, totalPages }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);