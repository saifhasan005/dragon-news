import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvater from '@/assets/user.png'
import Navlink from './Navlink';

const Navbar = () => {
    return (
        <div className='container mx-auto gap-4 mt-[25px] flex justify-between'>
            <div></div>
            <ul className='flex gap-4 text-gray-400 justify-between items-center'>
                <li><Navlink href={'/'}>Home</Navlink></li>
                <li><Navlink href={'/about-us'}>About</Navlink></li>
                <li><Navlink href={'/career'}>Career</Navlink></li>
            </ul>
            <div className='flex items-center gap-3'>
                <Image src={userAvater} alt='userAvater' width={60} height={60}/>
                <Link href={'/login'} className='btn bg-purple-500 text-white'>Login</Link>
            </div>
        </div>


    );
};

export default Navbar;