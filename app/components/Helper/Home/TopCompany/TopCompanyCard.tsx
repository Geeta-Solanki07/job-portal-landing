import React from "react";
import Image from "next/image";
import { GrLocation } from "react-icons/gr";

type Props = {
  data: {
    id: number;
    image: string;
    name: string;
    location: string;
    position: string;
  };
};

const TopCompanyCard = ({ data }: Props) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6 m-3 flex flex-col items-center">
      {/* Company Logo */}
      <Image
        src={data.image}
        alt={data.name}
        width={80}
        height={80}
        className="object-cover mx-auto"
      />

      {/* Company Name */}
      <h1 className="text-lg font-medium mt-4 text-center text-gray-800 dark:text-gray-200">
        {data.name}
      </h1>

      {/* Location */}
      <div className="flex items-center justify-center mt-3 space-x-2 text-gray-500 dark:text-gray-400">
        <GrLocation className="text-lg" />
        <p className="text-sm">{data.location}</p>
      </div>

      {/* Open Positions */}
      <div className="px-10 py-3 bg-blue-700/30 cursor-pointer hover:bg-blue-800 transition-all duration-300 hover:text-white text-blue-800 dark:text-gray-200 rounded-lg text-sm text-center mt-4">
        {data.position} Open Positions
      </div>
    </div>
  );
};

export default TopCompanyCard;
