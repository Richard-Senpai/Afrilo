/**
 * Storefront navigation links for desktop header, mobile drawer, and footer.
 */

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "Collections", href: "/shop?view=collections" },
  { label: "About", href: "/about" },
];

export const FOOTER_COLUMNS: { title: string; links: NavItem[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All Pieces", href: "/shop" },
      { label: "New Arrivals", href: "/shop?sort=newest" },
      { label: "Adire Edit", href: "/shop?collection=adire" },
      { label: "Mudcloth Tailoring", href: "/shop?collection=mudcloth" },
      { label: "Batik Drape", href: "/shop?collection=batik" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "Shipping & Returns", href: "/shipping-returns" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Atelier", href: "/contact" },
      { label: "My Account", href: "/account" },
    ],
  },
  {
    title: "House of Afrilo",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Saved Wishlist", href: "/wishlist" },
      { label: "Design System", href: "/design-system" },
    ],
  },
];
