import { authGuard } from "@/lib/auth";
import { supabaseUserRepository } from "@/lib/db";
import { AddressManager } from "@/components/account/AddressManager";

export const metadata = { title: "Saved Addresses" };

export default async function AccountAddressesPage() {
  const session = await authGuard.requireCustomer();
  const addresses = await supabaseUserRepository.listAddresses(session.userId);
  return <AddressManager initialAddresses={addresses} />;
}
