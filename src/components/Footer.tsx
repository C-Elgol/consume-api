import { SocialLinks } from "./SocialLinks";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/50 py-12">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-24">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {year} Your Name. All rights reserved.
          </p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
};