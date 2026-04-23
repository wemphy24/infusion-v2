"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between p-3">
          <Image
            src="/assets/logo-blp.webp"
            width={0}
            height={0}
            sizes="100vw"
            alt="Logo bali legal partner"
            className="size-14"
          />

          <div className="hidden md:flex items-center gap-6 font-medium">
            <Link href="/company-formation">Company Formation</Link>
            <Link href="#">Accounting Service</Link>
            <Link href="#">Real Estate Investment</Link>
            <Link href="#">Free Hold</Link>
            <Link href="#">Lease Hold</Link>
            <Link href="#">Short Term Rent</Link>
            <Link href="#">Blog</Link>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden text-ink">
            {open ? <HiX className="size-7" /> : <HiMenu className="size-7" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden flex flex-col gap-2 p-4 h-screen font-medium">
            <Link href="/company-formation">Company Formation</Link>
            <Link href="#">Accounting Service</Link>
            <Link href="#">Real Estate Investment</Link>
            <Link href="#">Free Hold</Link>
            <Link href="#">Lease Hold</Link>
            <Link href="#">Short Term Rent</Link>
            <Link href="#">Blog</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
