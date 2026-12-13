/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import Image from "next/image";
import payments from "../../../../public/payments.webp";
import FooterServiceStrip from "@/components/public-view/common/FooterServiceStrip";
import { Facebook, Instagram } from "lucide-react";
import { useGetAllCategoriesQuery } from "@/redux/features/category/category.api";

const usefulLinks = [
  { title: "Blog", link: "/blog" },
  { title: "Our contacts", link: "/our-contacts" },
  { title: "Delivery & Return", link: "/delivery-return" },
];

const TikTokIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
);

const socials = [
  { icon: Facebook, href: "https://www.facebook.com/farinfusion" },
  {
    icon: Instagram,
    href: "https://www.instagram.com/farin_fusion",
  },
  {
    icon: TikTokIcon,
    href: "https://www.tiktok.com/@farinfusion?_r=1&_t=ZS-91GQBOoLAFE",
  },
];

export default function FarinFusionFooter() {
  const { data: categories } = useGetAllCategoriesQuery({});
  return (
    <footer className="primaryDark text-white">
      <div className="container max-w-352 mx-auto border-b px-4 border-white/10">
        <FooterServiceStrip />
      </div>

      <div className="container max-w-352 mx-auto px-4 py-7 lg:py-14">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="logo-press inline-block">
              <Image
                src="/assets/FRN-Logo-scaled.webp"
                alt="Farin Fusion"
                width={180}
                height={50}
                className="mb-3 w-44 lg:mb-4 lg:w-80"
              />
            </Link>

            <p className="text-xs leading-relaxed text-white/60 sm:text-sm lg:max-w-xs">
              At FarinFusion, we don’t just sell products — we deliver skincare
              solutions. Explore authentic, high-quality beauty essentials with
              fast delivery and trusted service across Bangladesh.
            </p>
          </div>

          <div>
            <h4 className="mb-2 text-base font-semibold lg:mb-4 lg:text-lg">Categories</h4>
            <ul className="space-y-1.5 text-[13px] text-white/60 lg:space-y-2 lg:text-sm">
              {categories?.data?.slice(0, 5).map((category: any) => (
                <li key={category._id}>
                  <Link
                    href={`/shop?category=${category.slug}`}
                    className="hover:text-[#e1c55c] transition-colors"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 text-base font-semibold lg:mb-4 lg:text-lg">Useful Links</h4>
            <ul className="space-y-1.5 text-[13px] text-white/60 lg:space-y-2 lg:text-sm">
              {usefulLinks.map((item) => (
                <li key={item.title}>
                  <Link href={item.link} className="hover:text-[#e1c55c] transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 flex items-center justify-between lg:col-span-1 lg:block">
            <h4 className="text-base font-semibold lg:mb-3 lg:text-lg">Subscribe us</h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }) => (
                <Link
                  href={href}
                  target="_blank"
                  key={href}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e1c55c]/20 hover:text-[#e1c55c] transition"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 md:flex-row lg:mt-10 lg:pt-6">
          <p className="text-xs text-white/50 text-center md:text-left">
            © {new Date().getFullYear()} FarinFusion | All Rights Reserved.
            Developed by{" "}
            <Link href={"https://dotskillsbd.com"} target="_blank">
              <span className="text-[#e1c55c] font-medium">DotSkillsBD</span>
            </Link>
          </p>

          <Image
            src={payments}
            alt="payments"
            width={220}
            height={220}
            priority
            quality={90}
            className="h-auto w-44 lg:w-[220px]"
          />
        </div>
      </div>
    </footer>
  );
}
