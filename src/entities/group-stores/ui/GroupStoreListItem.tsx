import Image from "next/image";
import Link from "next/link";
import { Store } from "../../store/types";

interface GroupStoreListItemProps {
  store: Pick<
    Store,
    "id" | "thumbnail" | "name" | "infoStoreCategory" | "address" | "isBaged"
  >;
}

const GroupStoreListItem = ({ store }: GroupStoreListItemProps) => {
  const category = store.infoStoreCategory?.[0]?.value;

  return (
    <Link
      href={`/store/${store.id}`}
      className="flex items-center gap-4 py-4 border-b border-gray-200 last:border-b-0 group"
    >
      <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden">
        <Image
          src={store.thumbnail || "https://placehold.co/80x80/png"}
          alt={store.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-1 flex-grow">
        {category && (
          <p className="text-red-500 text-xs font-medium leading-tight tracking-tighter">
            {category}
          </p>
        )}
        <h3 className="text-gray-900 text-base font-normal leading-normal tracking-tight truncate group-hover:text-blue-600 transition-colors duration-200">
          {store.name}
        </h3>
        <p className="text-gray-600 text-xs font-medium leading-tight tracking-tighter truncate">
          {store.address}
        </p>
      </div>
    </Link>
  );
};

export default GroupStoreListItem;
