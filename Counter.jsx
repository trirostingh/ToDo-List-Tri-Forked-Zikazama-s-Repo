import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const fetchData = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/photos");
      const data = await res.json();
      console.log("Data fetched:", data.slice(0, 5)); // tampilkan 5 data pertama
      return data;
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // Mounting
  useEffect(() => {
    console.log("Komponen ini melakukan load saat mounting");
    fetchData();

    // Unmounting
    return () => {
      console.log("Komponen ini melakukan unmounting (dibersihkan)");
    };
  }, []);

  // Updating
  useEffect(() => {
    console.log("Komponen ini melakukan update, count:", count);
  }, [count]);

  function increment(event) {
    event.stopPropagation();
    setCount((prev) => prev + 1);
  }

  function decrement(event) {
    event.stopPropagation();
    setCount((prev) => prev - 1);
  }

  const ketimpa = () => {
    console.log("Div luar diklik (ketimpa)");
  };

  return (
    <div
      onClick={ketimpa}
      className="w-[220px] h-[260px] flex flex-col items-center justify-center gap-3 bg-teal-700 text-[40px] m-auto text-white rounded-xl shadow-lg"
    >
      <div>{count}</div>
      <button
        onClick={increment}
        className="px-4 py-2 bg-gray-700 text-white w-[80%] rounded-lg hover:bg-gray-800 transition"
      >
        Tambah
      </button>
      <button
        onClick={decrement}
        className="px-4 py-2 bg-red-700 text-white w-[80%] rounded-lg hover:bg-red-800 transition"
      >
        Kurang
      </button>
    </div>
  );
}

export default Counter;
