"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
export default function Home() {
  const [data, setData] = useState([]);
  const [cat, setCat] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  useEffect(() => {
    fetch("https://fakestoreapi.com/products/")
      .then((response) => response.json())
      .then((data) => {
        (setData(data), console.log(data));
      });
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories").then((response) =>
      response.json().then((data) => setCat(data)),
    );
  });
  const filteredData =
    activeCategory === "all"
      ? data
      : data.filter((item) => item.category === activeCategory);
  return (
    <div className="gap-10">
      <div className="flex gap-4 justify-center mt-10 mb-10 ml-10">
        <button
          className="border py-2 px-4 rounded-xl text-black"
          onClick={() => setActiveCategory("all")}
        >
          All
        </button>

        {cat.map((category, index) => (
          <button
            key={index}
            className="border py-2 px-4 rounded-xl text-black"
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredData.map((item, index) => (
          <div>
            <Link href={`/${item?.id}`} key={index}>
              <div className="bg-gray-100 p-4 border border-4 border-purple-200 grid flex-col gap-5 w-75 h-125 justify-center relative">
                <div className="w-60 h-60 relative top-0 flex justify-center">
                  <img
                    className="h-60 object-contain "
                    src={item.image}
                    alt=""
                  ></img>
                </div>
                <div className="h-60 flex flex-col gap-3">
                  <h2 className="line-clamp-2 object-contain text-black-700 h-10 overflow-clip font-bold flex justify-center items-center ">
                    {item?.title}
                  </h2>
                  <h1 className="text-gray-400">{item.category}</h1>
                  <p className="gap-4">
                    ⭐️{item.rating.rate} ({item.rating.count} ratings)
                  </p>
                  <p className="text-xl font-bold text-blue-600">
                    ${item.price}
                  </p>

                  <button className="bg-gradient-to-r from-blue-500 to-purple-500 h-8 w-55 text-white  flex justify-center items-center rounded-xl">
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
