import Link from "next/link";
import React from 'react';
async function getCategories() {
    const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
    const data = await res.json();
    return data.data;
}

const LeftsideBar = async ({ activeId }) => {
    const categories = await getCategories();
    // console.log(categories.news_category);
    return (
        <div>
            <p className="font-bold text-lg">All Category</p>
            <ul className="mt-[25px] flex flex-col gap-3">
                {categories.news_category.map((category) => (
                    <li
                        key={category.category_id}
                        className={`${activeId === category.category_id
                            ? "bg-pink-500 text-white"
                            : "bg-slate-100"
                            } p-2 rounded-md text-md text-center font-bold cursor-pointer text-black`}
                    >
                        <Link href={"/?category=" + category.category_id}>
                            {category.category_name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LeftsideBar;