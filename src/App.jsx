import React from "react";
import "./App.css";
import CityInput from "./components/CityInput";

export default function App() {
  return (
    <div className="app-root">
      <h2>تمرین هفته شانزدهم — پیشنهاد نام شهر (حساس به حروف)</h2>
      <CityInput />
    </div>
  );
}
