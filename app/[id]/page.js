"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function Detail() {
  const params = useParams();
  const id = params.id;

  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, [id]);
  console.log(data);
  return (
    <div className=" max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
      <div className=" border-white w-100 h-100 rounded-2xl p-10 flex items-center justify-center">
        <img className="w-100 h-100 " src={data?.image} alt="" />
      </div>
      <div className="space-y-6">
        <p className="text-sm text-gray-500">{data?.category}</p>
        <p className=" text-3xl font-bold">{data?.title}</p>
        <p className="texr-gray-600 ">{data?.description}</p>
        <p>
          ⭐️{data?.rating.rate} ({data?.rating.count} ratings)
        </p>

        <p className="text-xl font-bold text-indigo-600">${data?.price}</p>
      </div>
    </div>
  );
}
