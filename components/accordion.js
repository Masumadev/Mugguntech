"use client";
import React, { useState } from "react";
import Image from "next/image";

const Accordion = ({ data }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {data.map((item, index) => (
        <li key={index} className="rounded-[15px] overflow-hidden">
          <h4
            onClick={() => toggle(index)}
            className={`flex justify-between items-center text-[18px] font-semibold relative cursor-pointer p-4 ${
              openIndex === index ? "bg-[#f3f3f3]" : "bg-[var(--light-bg)]"
            }`}
          >
            {item.namedata}
            <Image
              src="/downarrow.png"
              height={28}
              width={28}
              alt="arrow"
              className={`ml-5 transition-transform ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </h4>

          {openIndex === index && (
            <div className="px-4 py-4 bg-[var(--light-bg)]">
              <p className="font-semibold text-[#333333]">{item.detail}</p>
            </div>
          )}
        </li>
      ))}
    </>
  );
};

export default Accordion;