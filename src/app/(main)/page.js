import LeftsideBar from "@/Components/Homepage/news/LeftsideBar";
import RightSideBar from "@/Components/Homepage/news/RightSideBar";

async function getNewsByCategoryID(id) {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${id}`);
  const data = await res.json();
  return data.data;
}

export default async function Home() {
  const news = await getNewsByCategoryID('01');

  return (
    <div className="my-[60px] container mx-auto grid grid-cols-12 gap-4">
      <div className="col-span-3">
        <LeftsideBar activeId={null} />
      </div>
      <div className="col-span-6">
        <h2 className="font-bold text-lg mb-4">All News</h2>
        {news.map((n) => (
          <div key={n._id} className="mb-4 p-4 border rounded-md shadow-sm">
            <img src={n.image_url} alt={n.title} className="w-full h-48 object-cover rounded" />
            <h3 className="font-bold text-md mt-2">{n.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{n.details?.slice(0, 100)}...</p>
          </div>
        ))}
      </div>

      <div className="col-span-3">
        <RightSideBar/>
      </div>

    </div>
  );
}