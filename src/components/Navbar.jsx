"use client";
import { useTheme } from "@/Context";
import Link from "next/link";
import NavLink from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react";


const Navbar = () => {
    const router = useRouter();

  const {user, setUser}=useTheme()
  const pathname = usePathname();
  const isActive = (path) => (pathname === path ? "active" : "");
  

  const handleLogout=()=>{

localStorage.setItem('user', '');
setUser('')

      router.push('/login');

  }

  const menu = (
    <>
      <li>
        <NavLink className={isActive("/")} href={"/"}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink className={isActive("/books")} href={"/books"}>
          Books
        </NavLink>
      </li>
      <li>
        <NavLink className={isActive("/about")} href={"/about"}>
          About
        </NavLink>
      </li>
      <li>
        <NavLink className={isActive("/contact")} href={"/contact"}>
          Contact
        </NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-10">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {menu}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">Book Store</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{menu}</ul>
      </div>
      <div className="navbar-end">
        {!user ?<Link href={'/'} className="btn">Login</Link>:
        <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        
        <li><Link href={'/book/add'}>Add book</Link></li>
        <li><Link href={'/book/manage'}>manage book</Link></li>
        <li><button type="button" onClick={handleLogout}>Logout</button></li>
      </ul>
    </div>}
      </div>
    </div>
  );
};

export default Navbar;

