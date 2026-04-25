import React from 'react';
import logo from '@/assets/logo.png'
import Image from 'next/image';
import { compareAsc, format } from "date-fns";
const Header = () => {
    return (
        <div className='text-center py-8 space-y-4'>
            <Image className='mx-auto' width={300} height={200} alt='logo' src={logo}/>
            <p className='text-gray-400'>Journalism Without Fear ot Favour</p>
            <p>{format(new Date(), "EEE, MMM dd, yyyy")}</p>
        </div>
    );
};

export default Header;