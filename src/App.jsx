import React, { useState } from "react";
import { items } from "./data.js";
import { isValid, finalPrice } from "./logic.js";

function Card({ item, quantity }) {
  return <article className="card">

  </article>;
}

export default function App() {
  const [query,setQuery]=useState(1);
  return <main>
    <h1>Kalkulatori i zbritjeve</h1>
    <label>Sasia 
      <input type="number" step="any" value={query} onChange={(e)=>setQuery(e.target.value)} /></label>
    <div className="grid">
      const shows=items.amount.filter((raw)=> {isValid(raw)});
      {shows.length===<p></p>
    </div>
  </main>;
}
