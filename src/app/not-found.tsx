import { PageHero } from "@/components/sections/product";

export default function NotFound() {
  return (
    <PageHero
      title="Page not found"
      body="The page you are looking for does not exist or has moved."
      actions={[
        { label: "Back to home", href: "/", variant: "primary" },
        { label: "Explore products", href: "/products/", variant: "outline" },
      ]}
    />
  );
}
