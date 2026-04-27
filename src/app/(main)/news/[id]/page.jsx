import { getNewsDetailsByID } from "@/lib/data";
import Image from "next/image";

const NewsDetailsPage = async ({ params }) => {
    const { id } = await params;
    const news = await getNewsDetailsByID(id);
    const singleNews = news[0];
    return (
        <div className="border p-5 rounded-md border-pink-300 container mx-auto my-8">
            <div className="flex gap-3">
                <p className="text-[12px] mb-[7px] text-gray-500 dark:text-white">Author Name: {singleNews.author.name}</p>
                <p className="text-[12px] mb-[7px] text-gray-500 dark:text-white">Published Date: {singleNews.author.published_date}</p>
            </div>
            <Image width={500}
                height={192} src={singleNews.image_url} alt={singleNews.title} className="w-full h-48 object-cover rounded" />
            <h3 className="font-bold text-md mt-2">{singleNews.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{singleNews.details}</p>
        </div>
    );
};

export default NewsDetailsPage;