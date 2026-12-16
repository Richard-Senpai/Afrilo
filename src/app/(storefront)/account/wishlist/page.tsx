import { WishlistView } from "@/components/product/WishlistView";
import { listProducts } from "@/services/product-service";

export const metadata = { title: "Saved Wishlist" };

export default async function AccountWishlistPage() {
  const { items } = await listProducts({ page: 1, pageSize: 100 });
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-burgundy">
          Your Saved Pieces
        </h2>
        <p className="mt-1 text-sm text-black/65">
          Synced to your Afrilo account across devices.
        </p>
      </div>
      <WishlistView allProducts={items} />
    </div>
  );
}
