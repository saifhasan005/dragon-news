import Image from "next/image";

async function getCategories() {
  const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
  const data = await res.json();
  return data.data;
}
export default async function Home() {
  const categories = await getCategories();
  console.log(categories.news_category);
  return (
    <div className="my-[60px] container mx-auto grid grid-cols-12 gap-4">
      <div className="col-span-3">
        <p className="font-bold text-lg">All Category</p>
        <ul className="mt-[25px] flex flex-col gap-3">
          {
            categories.news_category.map(category => {
              return <li className="p-2 rounded-md text-md text-center font-bold bg-slate-100" key={category.category_id}>{category.category_name}</li>
            })
          }
        </ul>
      </div>
      <div className="col-span-6">
        All News
      </div>
      <div className="col-span-3">
        Social icon
      </div>
    </div>
  );
}
