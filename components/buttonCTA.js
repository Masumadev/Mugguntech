'use client';
import Link from 'next/link';
import React from 'react'

const ButtonCTA = ({ text="CTA", link="", styletype="", target="" }) => {
  return (
    <Link href={link} target={target} className={`ctadefault ${styletype}`} dangerouslySetInnerHTML={{__html: text}} />
  )
}

export default ButtonCTA