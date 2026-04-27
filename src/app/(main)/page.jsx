import LeftsideBar from "@/Components/Homepage/news/LeftsideBar";
import NewsCard from "@/Components/Homepage/news/NewsCard";
import RightSideBar from "@/Components/Homepage/news/RightSideBar";

async function getNewsByCategoryID(id) {
  const res = await fetch("https://openapi.programming-hero.com/api/news/category/" + id);
  const data = await res.json();
  return data.data;
}

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const activeCategoryId = params?.category || "01";
  const news = await getNewsByCategoryID(activeCategoryId);

  return (
    <div className="my-[60px] container mx-auto grid grid-cols-12 gap-4">

      <div className="col-span-3">
        <LeftsideBar activeId={activeCategoryId} />
      </div>
      <div className="col-span-6">
        <h2 className="font-bold text-lg mb-4">All News</h2>

        {news.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <p className="text-xl font-bold">No News Found!</p>
            <p className="text-sm mt-2">এই category তে কোনো news নেই।</p>
          </div>
        ) : 
        <NewsCard news={news} key={news._id}/>
        }
      </div>

      {/* Right Sidebar */}
      <div className="col-span-3">
        <RightSideBar />
      </div>

    </div>
  );
}