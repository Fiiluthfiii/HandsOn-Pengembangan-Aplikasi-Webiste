"use client";

import { createContext, useContext, useReducer } from "react";

const KrsContext = createContext(null);

function reducer(state, action) {
  if (action.type === "TAMBAH") {
    if (state.some((item) => item.kode === action.payload.kode)) return state;
    return [...state, action.payload];
  }

  if (action.type === "HAPUS") {
    return state.filter((item) => item.kode !== action.payload);
  }

  return state;
}

export function KrsProvider({ children }) {
  const [pilihan, dispatch] = useReducer(reducer, []);
  const total = pilihan.reduce((jumlah, item) => jumlah + item.sks, 0);

  return (
    <KrsContext.Provider value={{ pilihan, total, dispatch }}>
      {children}
    </KrsContext.Provider>
  );
}

export function useKrs() {
  return useContext(KrsContext);
}

export function TotalSks() {
  const { total } = useKrs();
  return <strong>{total}</strong>;
}
