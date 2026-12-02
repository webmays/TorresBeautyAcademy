import { BRAND } from "../../data/siteContent";

export function BrandLogo() {
  return (
    <>
      <span className="brand-logo__name">{BRAND.name}</span>
      <span className="brand-logo__tagline">{BRAND.subtitle}</span>
    </>
  );
}
