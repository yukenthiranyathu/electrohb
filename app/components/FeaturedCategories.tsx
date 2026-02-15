// components/FeaturedCategories.tsx
import React from "react";
import Link from "next/link";
import { Category } from "@/types";
import { FiArrowRight } from "react-icons/fi";

const categories: Category[] = [
  {
    id: 1,
    name: "Smartphones",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDwBck3yxu8F1JcxLI9VbjlBpc-QFzuNRzoqrgTPN1DVBmkalSspvc1Y0qtveJF29cEApnhzi3_7Rht9V2ZS1TimHPzahLIfDp9NSKeW4keYyvXZdrg4wYlNjUeuUoLzHGe2xm07PQDCxuEwO8X-mbGFnrz5vtz0Pmzu6-AOBbO1Le0678YwXuJck-jTOWyW3jlfBh5i-BFUEF-p5DmQ4TCkW_jilFdKyLXtZSHm4QsdeFxZNaIOMgV0XwcpCU6OFPZNCaFM1d05o8",
    imageAlt: "Smartphone icon representation",
  },
  {
    id: 2,
    name: "Laptops",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCde3e5LBN6wqYTQTS2yY9TbkVZ9w263kEdLbkTxCTp4Todo-aL7_NNiTkq44LkjQ2Az8nbGx2Pcf5pNR0Vdk6Lqlwn4EwZYnr_13vSk53-nh14kFXJtVpoBep3-G0PZyEnUzy2J1nTYv7pFQLGjLWb8GEngiMLHUmvdtbmCM-8fXofFPy48lrjRINuhvTSIJiCM73UtbIEJj5eY_QIM8RncH0K8gHMQsghiSr03JQTc3CWjo3RNPr8VFatM7zv7jhY22Z9laCucUg",
    imageAlt: "Modern thin laptop icon representation",
  },
  {
    id: 3,
    name: "Audio",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCKztyuXXkX8arcWlDJ3O2DtoqIMPVfBc4ficFSdMnrB17hqoeGDFFoMcVzgatBo_TvAhqi_f_gZtjR2v7zJ9tnXFyAkC506GZkwjHIFaMqt1ro-qFJQqWYt_s5zf8tTxue1pZ2fzIbx8Ak5ebbpksLZZO88FyreRMcKWWhriue09M5IP1zUExwNNaztm1-IVbwEozFCLZUAHaEcCAL8-Chyhub_6QKDIhZ49IX-kUvvIIxVaPXN08Elt35hODjc0i80CzkU8BMHK8",
    imageAlt: "Noise canceling headphones representation",
  },
  {
    id: 4,
    name: "Watches",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCpPNf_teHGZwlR0jp7zIhA7RwzgEOeOYe0ExryNyXuuID5BuuuEW2Kdd5jPyyLBLy3AIIQZjWel2V6HQ3ThYCEMnHka5Qh0tCS0Bu9NcpLsiOiixpbB74PdIsEJLXs-ArAJ0FRo2CbhfhQwFfDnkzNjnryZA0KIXe_ky92AqA85ub_dxq7l7NBo5uBb3QoWp0nkzONXvxqkv6hlQIw79-0B7Za8ZOH8zDL4zVOz92-NU-uLETui9dz2y-JYhT76-vUJq05CH-sSQE",
    imageAlt: "Minimalist smartwatch representation",
  },
  {
    id: 5,
    name: "Gaming",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAHNGL23cJD3_a36TwAM-PTOVJpUfISSHIEuJFwjM334jMZZanLGaImZ1jIXhaCBU-UxsMaRa2MG75f6hYJdOWLYDNilreLdec2Ai0ii7VpKM0UdFCPGw65E83XjGjAXbMqLwwv90fKafZWIpgjQwlMCWE8Cg4zgyKKmO2c6_MWyywD4M5p1e9oV3km7b6TdnnnCdoaD4ZKzCPDLjmubPUzRAGaIXFS4f2wTqHi1A3oMMOPTJSs5kGPlXRp7msw05-2yCE4KnHLqlE",
    imageAlt: "Gaming peripheral representation",
  },
  {
    id: 6,
    name: "Accessories",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBEpfODt1YGVlai0QYKu0p4w3hmR4HWZrz-PQP2Y9w640fsj385iUxcHLz6Ieu_VhCj-OVN3WoMAf1acnRdvq7mIth-NjyLOUuy8cnE-5ZTVhubTye5QSceCxLh7pTrhHobs8kzAjBiL2S_vZ8pXynKw4dg2-9BqpLYaTZ-m_qhQZUmgGQDCrD_uDNt2i8F7fZMJA9KvWX1HcjqcK_8kWYa78glq6l70x21vlGKIeAbw9R-UPVP_1gJI8rAi49PnvkwF3NdK_nNel0",
    imageAlt: "Computer mouse representation",
  },
];

const FeaturedCategories: React.FC = () => {
  return (
    <section className="px-2 sm:px-0">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 sm:gap-0 mb-6 sm:mb-8">
        <div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight">
            FEATURED CATEGORIES
          </h3>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Explore our wide range of premium electronics
          </p>
        </div>
        <Link
          href="/categories"
          className="text-[#2bee6c] font-bold text-xs sm:text-sm uppercase flex items-center gap-1 sm:gap-2 hover:underline"
        >
          View All Categories <FiArrowRight className="text-lg sm:text-xl" />
        </Link>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.name.toLowerCase()}`}
            className="group cursor-pointer text-center space-y-2 sm:space-y-3"
          >
            <div className="aspect-square bg-gray-100 rounded-full overflow-hidden p-4 sm:p-5 md:p-6 lg:p-8 flex items-center justify-center group-hover:bg-[#2bee6c]/20 transition-all">
              <img
                src={category.image}
                alt={category.imageAlt}
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <p className="font-bold text-[10px] sm:text-xs md:text-sm uppercase tracking-wider group-hover:text-[#2bee6c] transition-colors">
              {category.name}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCategories;
