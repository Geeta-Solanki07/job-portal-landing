"use client";

import React from "react";
import { BsBookmark } from "react-icons/bs";
import Image from "next/image";
import { BiBriefcase } from "react-icons/bi";
import { GrLocation } from "react-icons/gr";

type Props = {
  job: {
    id: number;
    image: string;
    title: string;
    location: string;
    jobType: string;
    urgency: string;
  };
};

const JobCard = ({ job }: Props) => {
  return (
    <div className="border-[1.5px] border-gray-300 dark:border-gray-700 rounded-lg p-6 relative">
      <div className="w-7 h-7 absolute right-4 top-4 flex items-center justify-center rounded-full hover:bg-gray-300 dark:hover:bg-gray-800 cursor-pointer transition-all">
        <BsBookmark className="w-3 h-3" />
      </div>

      <div className="flex space-x-4">
        <Image src={job.image} alt={job.title} width={50} height={50} />
        <div>
          <h1 className="text-base font-medium">{job.title}</h1>
          <div className="flex items-center space-x-6 mt-2">
            <div className="flex items-center space-x-1 text-gray-500">
              <BiBriefcase className="w-5 h-5" />
              <p className="text-gray-500 text-sm">Segment</p>
            </div>
            <div className="flex items-center space-x-1 text-gray-500">
              <GrLocation className="w-5 h-5" />
              <p className="text-gray-500 text-sm">{job.location}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4 mt-3">
        <div className="px-4 py-1 border bg-blue-600/30 dark:bg-blue-950/30 rounded-full text-sm text-blue-700 dark:text-blue-300">
          {job.jobType}
        </div>
        <div
          className={`px-4 py-1 rounded-full text-xs ${
            job.urgency === "Urgent"
              ? "bg-red-600/30 dark:bg-red-300/30 text-red-700 dark:text-red-300"
              : "bg-green-600/30 dark:bg-green-700 text-green-700 dark:text-green-300"
          }`}
        >
          {job.urgency}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
