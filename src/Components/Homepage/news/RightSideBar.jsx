import React from 'react';
import { FaGoogle } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
const RightSideBar = () => {
    return (
        <div >
            <h2>Login With</h2>
            <div className='mt-[20px] flex flex-col gap-2'>
                <button className='dark:text-black btn-secondary btn'>
                    <FaGoogle />
                    Login With Google</button>
                <button className='btn border-blue-500 mt-[10px]'>
                    <FaGithub />
                    Login With gitHub</button>
            </div>
        </div>
    );
};

export default RightSideBar;