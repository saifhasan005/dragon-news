import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const NewsCard = ({ news }) => {
    return (
        <div>
            {
                news.map((n) => (
                    <div key={n._id} className="mb-4 p-4 border rounded-md shadow-sm">
                        <Image width={500}
                            height={192} src={n.image_url} alt={n.title} className="w-full h-48 object-cover rounded" />
                        <h3 className="font-bold text-md mt-2">{n.title}</h3>
                        <p className="truncate text-sm text-gray-500 mt-1">{n.details}</p>
                        <Link href={`/news/${n._id}`}>
                        <button className='bg-pink-500 p-1 text-[12px] rounded-md mt-[12px]'>Read More</button>
                        </Link>
                    </div>
                ))
            }
        </div>
    );
};

export default NewsCard;