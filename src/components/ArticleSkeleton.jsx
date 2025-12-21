import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ArticleSkeleton() {
  return (
    <div className="w-full p-3 rounded-xl mb-3.5 shadow">
      <section>
        <Skeleton
          height={200}
          width="50%"
          className="bg-gray-500 mb-2 rounded-lg"
        />
        <div className="mb-2">
          <Skeleton height={20} width="70%" />
          <Skeleton count={3} />
        </div>
      </section>
      <section className="text-[#c4c7c5] flex items-center">
        <Skeleton width="30%" />
        <Skeleton width="30%" />
      </section>
    </div>
  );
}
