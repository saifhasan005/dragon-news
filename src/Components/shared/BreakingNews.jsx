import React from 'react';
import Marquee from 'react-fast-marquee';
const news = [
    {
        id: "1",
        title: 'Breaking News: Major Unfold in the City'
    },
    {
        id: "2",
        title: 'Breaking News: New Policy Announced by the Government' 
    },
    {
        id: "3",
        title: 'Breaking News: Sorts team wins the Championship'
    },
]

const BreakingNews = () => {
    return (
        <div className='flex justify-between items-center bg-gray-200 gap-4 py-4 px-2 container mx-auto'>
            <button className='btn btn-secondary'>Latest News</button>
            <Marquee pauseOnHover={true}>
                {news.map(n=>{
                   return <span className='dark: text-black' key={n.id}>{n.title}</span>
                })}
            </Marquee>
        </div>
    );
};

export default BreakingNews;