"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [history, setHistory] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

const recordsPerPage = 10;
  useEffect(() => {
    fetchISS();

    const interval = setInterval(() => {
      fetchISS();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const fetchISS = async () => {
    try {
      const response = await axios.get(
        "https://api.wheretheiss.at/v1/satellites/25544"
      );

     setHistory((prev) => [response.data, ...prev]);
    } catch (error) {
      console.error(error);
    }
  };
const indexOfLastRecord =
  currentPage * recordsPerPage;

const indexOfFirstRecord =
  indexOfLastRecord - recordsPerPage;

const currentRecords =
  history.slice(
    indexOfFirstRecord,
    indexOfLastRecord
  );
  return (
    <div className="p-10" >
      <div className="flex justify-end mb-4">
      <button
  onClick={() => {
    document.cookie =
      "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "/login";
  }}
  className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
>
  Logout
</button>
</div>
      <h1 className="text-3xl font-bold mb-6 text-center text-decoration: underline text-yellow-500 decoration-red-500">
        🚀LIVE ISS DASHBOARD(TELEMETRY LOG) 🚀
      </h1>

      <table className="border-collapse border border-gray-400 w-full">
  <thead>
    <tr>
      <th className="border border-blue-500 p-2 text-red-500 w-12">S.No</th>
      <th className="border border-blue-500 p-2 text-red-500">Latitude(Degrees)</th>
      <th className="border border-blue-500 p-2 text-red-500">Longitude(Degrees)</th>
      <th className="border border-blue-500 p-2 text-red-500">Altitude(km)</th>
      <th className="border border-blue-500 p-2 text-red-500">Velocity(km/h)</th>
    </tr>
  </thead>

  <tbody>
    {currentRecords.map((item, index) => (
      <tr key={index}
      className={
        (index === 0 ? "font-bold " : "") +
      (index % 2 === 0 ? "bg-yellow-300 text-black" : "text-white bg-black")
    }
      >
         <td className="border border-blue-500 p-2 text-red-500">
        {(currentPage - 1) * 10 + index + 1})-
      </td>
        <td className="border p-2">{item.latitude}</td>
        <td className="border p-2">{item.longitude}</td>
        <td className="border p-2">{item.altitude}</td>
        <td className="border p-2">{item.velocity}</td>
      </tr>
    ))}
  </tbody>
</table>
<div className="flex justify-between mt-4">

  <button
    onClick={() =>
      setCurrentPage(
        Math.max(currentPage - 1, 1)
      )
    }
    className="bg-red-500 text-white px-4 py-2 rounded"
  >
    Previous
  </button>

  <button
    onClick={() =>
      setCurrentPage(currentPage + 1)
    }
    className="bg-green-500 text-white px-4 py-2 rounded"
  >
    Next
  </button>

</div>
<p className="mt-2 text-center">
  Page {currentPage}
</p>
    </div>
  );
}