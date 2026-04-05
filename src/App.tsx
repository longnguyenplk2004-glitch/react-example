import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Waves, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  ChevronRight,
  Clock,
  ShieldCheck,
  UserCheck,
  Globe,
  Wand2,
  X,
  ArrowUp
} from "lucide-react";
import { useState, useEffect } from "react";

const translations = {
  vi: {
    nav: {
      treatments: "Dịch vụ",
      about: "Giới thiệu",
      packages: "Gói dịch vụ",
      contact: "Liên hệ",
      bookNow: "Đặt lịch ngay"
    },
    hero: {
      title: "Thiên đường",
      subtitle: "Chăm sóc bản thân",
      description: "Trải nghiệm sự hài hòa hoàn hảo giữa độ chính xác y khoa và chăm sóc sức khỏe toàn diện tại L'OPIA.",
      explore: "Khám phá dịch vụ",
      ourStory: "Câu chuyện của chúng tôi",
      bookNow: "Đặt lịch ngay"
    },
    philosophy: {
      tag: "Triết lý của chúng tôi",
      title: "Hòa mình cùng thiên nhiên qua khoa học",
      description: "Tại L'OPIA, chúng tôi tin rằng vẻ đẹp thực sự là phản chiếu của sức khỏe. Phương pháp của chúng tôi kết hợp những tiến bộ y khoa mới nhất với các liệu pháp toàn diện lâu đời để mang lại trải nghiệm chăm sóc sức khỏe toàn diện.",
      certified: "Chứng nhận",
      premium: "Cao cấp"
    },
    treatments: {
      tag: "Chuyên môn của chúng tôi",
      title: "Dịch vụ chọn lọc",
      medical: {
        title: "Thẩm mỹ Y khoa",
        desc: "Các thủ thuật không phẫu thuật tiên tiến được thiết kế để tôn vinh vẻ đẹp tự nhiên của bạn với độ chính xác y khoa."
      },
      holistic: {
        title: "Liệu pháp Toàn diện",
        desc: "Trẻ hóa tâm trí và cơ thể với các liệu pháp massage đặc trưng và các nghi thức chăm sóc sức khỏe truyền thống."
      },
      skincare: {
        title: "Chăm sóc da Nâng cao",
        desc: "Các liệu pháp chăm sóc da mặt cá nhân hóa sử dụng các sản phẩm đẳng cấp thế giới như Biologique Recherche và OSKIA."
      },
      learnMore: "Tìm hiểu thêm"
    },
    stats: {
      doctors: "Bác sĩ chuyên gia",
      treatments: "Dịch vụ",
      clients: "Khách hàng hài lòng",
      experience: "Năm kinh nghiệm"
    },
    ritual: {
      title: "Trải nghiệm Nghi thức L'OPIA"
    },
    packages: {
      tag: "Gói dịch vụ đặc quyền",
      title: "Hành trình chăm sóc cá nhân hóa",
      book: "Đăng ký gói",
      items: [
        {
          name: "L'OPIA Signature Rejuvenation",
          price: "39.900.000đ",
          original: "44.100.000đ",
          features: ["HIFU Toàn Mặt (700 Shots)", "RF Collagen Săn Chắc", "Botox Xóa Nhăn Trán (Hàn Quốc)"],
          highlight: "Phổ biến nhất",
          icon: Sparkles,
          image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop"
        },
        {
          name: "Clear Skin Confidence",
          price: "5.500.000đ",
          original: "6.490.000đ",
          features: ["Trị mụn Acne Light", "Chemical Peel Tái Tạo", "Glass Skin Thanh Lọc"],
          highlight: "Dành cho da mụn",
          icon: ShieldCheck,
          image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
        },
        {
          name: "Weekend Glow Ritual",
          price: "990.000đ",
          original: "1.320.000đ",
          features: ["Massage Toàn Thân 90 Phút", "Gội Đầu Thảo Mộc Premium", "Sơn Gel Thạch Nghệ Thuật"],
          highlight: "Thư giãn cuối tuần",
          icon: Clock,
          image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
        }
      ]
    },
    menu: {
      tag: "Thực đơn dịch vụ",
      title: "Trải nghiệm đẳng cấp 5 sao",
      tabs: {
        packages: "Gói ưu đãi",
        all: "Toàn bộ dịch vụ"
      },
      categories: {
        laser_hifu: "Laser & HIFU",
        acne_peel: "Mụn & Peel da",
        skincare: "Chăm sóc da",
        injectables: "Tiêm cấy chuyên sâu",
        hair_removal: "Triệt lông IPL",
        wellness: "Thư giãn & Tóc",
        nails: "Làm móng"
      },
      items: {
        laser_hifu: [
          { name: "Laser Toning", price: "1.900.000đ", desc: "Điều trị sắc tố, làm sáng da." },
          { name: "Laser Carbon Peel", price: "2.900.000đ", desc: "Thanh lọc da, se khít lỗ chân lông." },
          { name: "Laser Fractional (1 Nốt)", price: "550.000đ", desc: "Điều trị nốt ruồi, mụn thịt." },
          { name: "Laser Fractional (5-10 Nốt)", price: "2.200.000đ", desc: "Điều trị vùng nốt ruồi, mụn thịt." },
          { name: "Laser Fractional (Toàn Mặt)", price: "5.800.000đ", desc: "Tái tạo bề mặt da toàn diện." },
          { name: "Laser Fractional (1/2 Lưng)", price: "5.900.000đ", desc: "Điều trị thâm, sẹo vùng lưng." },
          { name: "Laser Fractional (Toàn Lưng)", price: "8.850.000đ", desc: "Điều trị thâm, sẹo toàn lưng." },
          { name: "Laser Fractional (Môi)", price: "2.900.000đ", desc: "Trị thâm môi, tái tạo sắc tố." },
          { name: "Laser Fractional (Cánh Tay)", price: "6.900.000đ", desc: "Điều trị thâm, sẹo cánh tay." },
          { name: "Laser Fractional (Điều Trị Sẹo)", price: "6.900.000đ", desc: "Chuyên sâu điều trị sẹo rỗ." },
          { name: "HIFU Nọng (150 Shots)", price: "6.900.000đ", desc: "Tan mỡ nọng cằm, nâng cơ." },
          { name: "HIFU Toàn Mặt (700 Shots)", price: "36.950.000đ", desc: "Nâng cơ, trẻ hóa toàn mặt." },
          { name: "HIFU Mặt/Nọng (1000 Shots)", price: "42.000.000đ", desc: "Combo nâng cơ mặt và nọng cằm." },
          { name: "HIFU Bụng (1500 Shots)", price: "55.000.000đ", desc: "Săn chắc da bụng, giảm mỡ." }
        ],
        acne_peel: [
          { name: "Acne Basic (Nặn mụn y khoa)", price: "700.000đ", desc: "Lấy nhân mụn chuẩn y khoa." },
          { name: "Acne Light (Trị mụn ánh sáng)", price: "2.600.000đ", desc: "Diệt khuẩn mụn bằng công nghệ ánh sáng." },
          { name: "Chấm Peel (1 Nốt)", price: "580.000đ", desc: "Điều trị nốt mụn, sẹo bằng acid chuyên dụng." },
          { name: "Chemical Peel (Bong Nhẹ)", price: "2.900.000đ", desc: "Tái tạo da mức độ nhẹ." },
          { name: "Chemical Peel (Bong Vừa)", price: "3.900.000đ", desc: "Tái tạo da mức độ trung bình." }
        ],
        skincare: [
          { name: "RF Collagen", price: "2.950.000đ", desc: "Săn chắc và tăng đàn hồi da." },
          { name: "UltraDeep Layer", price: "1.850.000đ", desc: "Dưỡng sâu đa tầng, cấp ẩm tức thì." },
          { name: "Melasma Therapy", price: "1.200.000đ", desc: "Điều trị và phục hồi sắc tố da." },
          { name: "Sensitive Repair", price: "1.900.000đ", desc: "Phục hồi da nhạy cảm, tổn thương." },
          { name: "Glass Skin Purification", price: "990.000đ", desc: "Thanh lọc sâu, da căng bóng." },
          { name: "Ánh sáng IPL", price: "2.950.000đ", desc: "Phục hồi và trẻ hóa da bằng ánh sáng." }
        ],
        injectables: [
          { name: "Botox Thon Gọn Hàm", price: "6.9M - 11.5Mđ", desc: "Hàn Quốc hoặc Mỹ." },
          { name: "Botox Xóa Nhăn Trán", price: "4.2M - 5.9Mđ", desc: "Hàn Quốc hoặc Mỹ." },
          { name: "Botox Xóa Nhăn Mắt", price: "4.2M - 5.9Mđ", desc: "Hàn Quốc hoặc Mỹ." },
          { name: "Botox Cau Mày", price: "3.2M - 3.95Mđ", desc: "Hàn Quốc hoặc Mỹ." },
          { name: "Meso Acne", price: "2.950.000đ", desc: "Tiêm điều trị mụn chuyên sâu." },
          { name: "Aqua Skin", price: "15.900.000đ", desc: "Tiêm căng mướt, cấp ẩm sâu." },
          { name: "Nano Collagen", price: "20.900.000đ", desc: "Cấy Collagen tươi trẻ hóa." },
          { name: "Hial Repair", price: "9.900.000đ", desc: "Tiêm phục hồi cấu trúc da." },
          { name: "Exosome / Exocode", price: "Từ 9.900.000đ", desc: "Siêu phẩm phục hồi và trẻ hóa." },
          { name: "Profhilo (B.A.P 5 điểm)", price: "25.800.000đ", desc: "Tái cấu trúc sinh học đa tầng." },
          { name: "Jalupro", price: "Từ 12.900.000đ", desc: "Cấp ẩm phục hồi, trẻ hóa mắt." },
          { name: "Filler (Thụy Điển/Châu Âu)", price: "Từ 12.900.000đ", desc: "Làm đầy, tạo hình gương mặt." },
          { name: "Tiêm tan mỡ (Nọng/Body)", price: "Từ 8.900.000đ", desc: "Hủy mỡ cục bộ an toàn." }
        ],
        hair_removal: [
          { name: "Mép / Nách / 1/2 Tay", price: "450k - 500k", desc: "Triệt lông công nghệ IPL." },
          { name: "Mặt / Bikini", price: "700k - 720k", desc: "Triệt lông công nghệ IPL." },
          { name: "Ngực / Bụng / Toàn Tay", price: "800.000đ", desc: "Triệt lông công nghệ IPL." },
          { name: "1/2 Chân", price: "600.000đ", desc: "Triệt lông công nghệ IPL." },
          { name: "Toàn Chân", price: "900.000đ", desc: "Triệt lông công nghệ IPL." }
        ],
        wellness: [
          { name: "Massage Chuyên sâu", price: "350k - 950k", desc: "Đá nóng & Tinh dầu Organic UK." },
          { name: "Massage Thư giãn toàn diện", price: "1.000.000đ", desc: "Trải nghiệm spa đẳng cấp." },
          { name: "Gội đầu Thảo mộc Organic", price: "120k - 280k", desc: "Sản phẩm chính hãng, máy Dyson." },
          { name: "Gội đầu Pro (L'Oreal)", price: "200k - 300k", desc: "Sản phẩm chính hãng, máy Dyson." },
          { name: "Gội đầu Premium", price: "280k - 390k", desc: "Moroccanoil / Goldwell." },
          { name: "Nhuộm phủ bạc", price: "Từ 380.000đ", desc: "Thuốc Nhật cao cấp." }
        ],
        nails: [
          { name: "Làm sạch da Tay/Chân", price: "70.000đ", desc: "Vệ sinh móng chuyên nghiệp." },
          { name: "Sơn Gel Thạch / 3 Màu", price: "180k - 200k", desc: "Màu sơn đa dạng, bền đẹp." },
          { name: "Mắt mèo / Ombre / Tráng gương", price: "250.000đ", desc: "Kỹ thuật sơn nghệ thuật." },
          { name: "Trang trí (Vẽ/Đá/Charm)", price: "Từ 10k/móng", desc: "Thiết kế theo yêu cầu." }
        ]
      }
    },
    footer: {
      desc: "Định nghĩa lại sự chăm sóc sức khỏe sang trọng thông qua chuyên môn y khoa và sự chính xác nghệ thuật. Hành trình đến với vẻ đẹp vượt thời gian của bạn bắt đầu từ đây.",
      contact: "Liên hệ",
      newsletter: "Bản tin",
      newsletterDesc: "Tham gia cộng đồng của chúng tôi để nhận các ưu đãi độc quyền và mẹo làm đẹp.",
      emailPlaceholder: "Email của bạn",
      rights: "© 2026 L'OPIA Medical & Aesthetics. Bảo lưu mọi quyền.",
      privacy: "Chính sách bảo mật",
      terms: "Điều khoản dịch vụ"
    }
  },
  en: {
    nav: {
      treatments: "Treatments",
      about: "About",
      packages: "Packages",
      contact: "Contact",
      bookNow: "Book Now"
    },
    hero: {
      title: "A Haven for",
      subtitle: "Self-Care",
      description: "Experience the perfect harmony of medical precision and holistic wellness at L'OPIA.",
      explore: "Explore Treatments",
      ourStory: "Our Story",
      bookNow: "Book Now"
    },
    philosophy: {
      tag: "Our Philosophy",
      title: "Embracing Nature Through Science",
      description: "At L'OPIA, we believe that true beauty is a reflection of health. Our approach combines the latest medical advancements with time-honored holistic practices to provide a comprehensive wellness experience.",
      certified: "Certified",
      premium: "Premium"
    },
    treatments: {
      tag: "Our Expertise",
      title: "Curated Treatments",
      medical: {
        title: "Medical Aesthetics",
        desc: "Advanced non-surgical procedures designed to enhance your natural beauty with medical precision."
      },
      holistic: {
        title: "Holistic Therapies",
        desc: "Rejuvenate your mind and body with our signature massages and traditional wellness rituals."
      },
      skincare: {
        title: "Advanced Skincare",
        desc: "Personalized facial treatments using world-class products like Biologique Recherche and OSKIA."
      },
      learnMore: "Learn More"
    },
    stats: {
      doctors: "Expert Doctors",
      treatments: "Treatments",
      clients: "Happy Clients",
      experience: "Years Experience"
    },
    ritual: {
      title: "Experience the L'OPIA Ritual"
    },
    packages: {
      tag: "Exclusive Packages",
      title: "Personalized Wellness Journeys",
      book: "Book Package",
      items: [
        {
          name: "L'OPIA Signature Rejuvenation",
          price: "39,900,000₫",
          original: "44,100,000₫",
          features: ["HIFU Full Face (700 Shots)", "RF Collagen Firming", "Botox Forehead (Korean)"],
          highlight: "Most Popular",
          icon: Sparkles,
          image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop"
        },
        {
          name: "Clear Skin Confidence",
          price: "5,500,000₫",
          original: "6,490,000₫",
          features: ["Acne Light Treatment", "Chemical Peel Renewal", "Glass Skin Purification"],
          highlight: "For Acne-Prone Skin",
          icon: ShieldCheck,
          image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
        },
        {
          name: "Weekend Glow Ritual",
          price: "990,000₫",
          original: "1,320,000₫",
          features: ["90-Min Full Body Massage", "Premium Herbal Shampoo", "Artistic Gel Nail Polish"],
          highlight: "Weekend Bliss",
          icon: Clock,
          image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
        }
      ]
    },
    menu: {
      tag: "Service Menu",
      title: "5-Star Experience",
      tabs: {
        packages: "Packages",
        all: "All Services"
      },
      categories: {
        laser_hifu: "Laser & HIFU",
        acne_peel: "Acne & Peel",
        skincare: "Skincare",
        injectables: "Injectables",
        hair_removal: "IPL Hair Removal",
        wellness: "Wellness & Hair",
        nails: "Nail Art"
      },
      items: {
        laser_hifu: [
          { name: "Laser Toning", price: "1,900,000₫", desc: "Pigmentation treatment and skin brightening." },
          { name: "Laser Carbon Peel", price: "2,900,000₫", desc: "Skin purification and pore tightening." },
          { name: "Laser Fractional (1 Spot)", price: "550,000₫", desc: "Mole and skin tag removal." },
          { name: "Laser Fractional (5-10 Spots)", price: "2,200,000₫", desc: "Targeted mole and skin tag removal." },
          { name: "Laser Fractional (Full Face)", price: "5,800,000₫", desc: "Comprehensive skin resurfacing." },
          { name: "Laser Fractional (1/2 Back)", price: "5,900,000₫", desc: "Dark spot and scar treatment for back." },
          { name: "Laser Fractional (Full Back)", price: "8,850,000₫", desc: "Full back dark spot and scar treatment." },
          { name: "Laser Fractional (Lips)", price: "2,900,000₫", desc: "Lip pigmentation and rejuvenation." },
          { name: "Laser Fractional (Arms)", price: "6,900,000₫", desc: "Arm dark spot and scar treatment." },
          { name: "Laser Fractional (Scar Treatment)", price: "6,900,000₫", desc: "Intensive treatment for pitted scars." },
          { name: "HIFU Double Chin (150 Shots)", price: "6,900,000₫", desc: "Fat reduction and lifting for double chin." },
          { name: "HIFU Full Face (700 Shots)", price: "36,950,000₫", desc: "Full face lifting and rejuvenation." },
          { name: "HIFU Face & Chin (1000 Shots)", price: "42,000,000₫", desc: "Combined face and double chin lifting." },
          { name: "HIFU Abdomen (1500 Shots)", price: "55,000,000₫", desc: "Abdominal skin tightening and fat reduction." }
        ],
        acne_peel: [
          { name: "Acne Basic (Clinical Extraction)", price: "700,000₫", desc: "Medical grade acne extraction." },
          { name: "Acne Light (Light Therapy)", price: "2,600,000₫", desc: "Bacterial reduction using light technology." },
          { name: "Peel Spot (1 Spot)", price: "580,000₫", desc: "Targeted acne or scar treatment with acid." },
          { name: "Chemical Peel (Light)", price: "2,900,000₫", desc: "Mild skin resurfacing." },
          { name: "Chemical Peel (Medium)", price: "3,900,000₫", desc: "Medium depth skin resurfacing." }
        ],
        skincare: [
          { name: "RF Collagen", price: "2,950,000₫", desc: "Skin tightening and elasticity boost." },
          { name: "UltraDeep Layer", price: "1,850,000₫", desc: "Multi-layer deep hydration." },
          { name: "Melasma Therapy", price: "1,200,000₫", desc: "Pigmentation treatment and recovery." },
          { name: "Sensitive Repair", price: "1,900,000₫", desc: "Recovery for sensitive or damaged skin." },
          { name: "Glass Skin Purification", price: "990,000₫", desc: "Deep purification for glowing skin." },
          { name: "IPL Light Therapy", price: "2,950,000₫", desc: "Skin recovery and rejuvenation with light." }
        ],
        injectables: [
          { name: "Botox Jaw Slimming", price: "6.9M - 11.5M₫", desc: "Korean or USA products." },
          { name: "Botox Forehead Wrinkles", price: "4.2M - 5.9M₫", desc: "Korean or USA products." },
          { name: "Botox Eye Wrinkles", price: "4.2M - 5.9M₫", desc: "Korean or USA products." },
          { name: "Botox Frown Lines", price: "3.2M - 3.95M₫", desc: "Korean or USA products." },
          { name: "Meso Acne", price: "2,950,000₫", desc: "Intensive acne treatment injections." },
          { name: "Aqua Skin", price: "15,900,000₫", desc: "Deep hydration and glowing skin injections." },
          { name: "Nano Collagen", price: "20,900,000₫", desc: "Fresh collagen infusion for rejuvenation." },
          { name: "Hial Repair", price: "9,900,000₫", desc: "Skin structure recovery injections." },
          { name: "Exosome / Exocode", price: "From 9,900,000₫", desc: "Premium recovery and rejuvenation." },
          { name: "Profhilo (B.A.P 5 points)", price: "25,800,000₫", desc: "Multi-layer bio-remodeling." },
          { name: "Jalupro", price: "From 12,900,000₫", desc: "Hydration recovery and eye rejuvenation." },
          { name: "Filler (Sweden/Europe)", price: "From 12,900,000₫", desc: "Facial contouring and volumizing." },
          { name: "Fat Dissolving (Chin/Body)", price: "From 8,900,000₫", desc: "Safe localized fat reduction." }
        ],
        hair_removal: [
          { name: "Lip / Underarm / 1/2 Arm", price: "450k - 500k", desc: "IPL hair removal technology." },
          { name: "Face / Bikini", price: "700k - 720k", desc: "IPL hair removal technology." },
          { name: "Chest / Abdomen / Full Arm", price: "800,000₫", desc: "IPL hair removal technology." },
          { name: "1/2 Leg", price: "600,000₫", desc: "IPL hair removal technology." },
          { name: "Full Leg", price: "900,000₫", desc: "IPL hair removal technology." }
        ],
        wellness: [
          { name: "Intensive Massage", price: "350k - 950k", desc: "Hot stone & Organic UK essential oils." },
          { name: "Full Wellness Massage", price: "1,000,000₫", desc: "Premium spa experience." },
          { name: "Organic Herbal Shampoo", price: "120k - 280k", desc: "Authentic products, Dyson hair dryer." },
          { name: "Pro Shampoo (L'Oreal)", price: "200k - 300k", desc: "Authentic products, Dyson hair dryer." },
          { name: "Premium Shampoo", price: "280k - 390k", desc: "Moroccanoil / Goldwell." },
          { name: "Grey Coverage Dye", price: "From 380,000₫", desc: "Premium Japanese products." }
        ],
        nails: [
          { name: "Hand/Foot Cleaning", price: "70,000₫", desc: "Professional nail hygiene." },
          { name: "Gel Polish / 3 Colors", price: "180k - 200k", desc: "Durable and diverse color palette." },
          { name: "Cat Eye / Ombre / Mirror", price: "250,000₫", desc: "Artistic painting techniques." },
          { name: "Decoration (Art/Stone/Charm)", price: "From 10k/nail", desc: "Custom designs available." }
        ]
      }
    },
    footer: {
      desc: "Redefining luxury wellness through medical expertise and artistic precision. Your journey to timeless beauty begins here.",
      contact: "Contact",
      newsletter: "Newsletter",
      newsletterDesc: "Join our community for exclusive offers and beauty tips.",
      emailPlaceholder: "Your email",
      rights: "© 2026 L'OPIA Medical & Aesthetics. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service"
    }
  }
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-4 bg-brand-blue text-white rounded-full shadow-2xl hover:shadow-brand-blue/40 transition-shadow"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ lang, setLang, onShowPackages }: { lang: 'vi' | 'en', setLang: (l: 'vi' | 'en') => void, onShowPackages: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "glass-nav py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-2xl font-serif font-bold tracking-widest text-brand-blue">L'OPIA</span>
          <span className="text-[10px] tracking-[0.3em] font-medium text-brand-dark/60 uppercase -mt-1">Medical & Aesthetics</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
          <a href="#about" className="hover:text-brand-blue transition-colors px-4">{t.about}</a>
          <button onClick={onShowPackages} className="hover:text-brand-blue transition-colors px-4 uppercase">{t.treatments}</button>
          <a href="#contact" className="hover:text-brand-blue transition-colors px-4">{t.contact}</a>
          
          <div className="flex items-center gap-2 border-l border-brand-gold/20 pl-6">
            <button 
              onClick={() => setLang('vi')} 
              className={`text-[10px] font-bold transition-all ${lang === 'vi' ? 'text-brand-blue' : 'text-brand-dark/40 hover:text-brand-dark'}`}
            >
              VI
            </button>
            <span className="text-brand-dark/20">|</span>
            <button 
              onClick={() => setLang('en')} 
              className={`text-[10px] font-bold transition-all ${lang === 'en' ? 'text-brand-blue' : 'text-brand-dark/40 hover:text-brand-dark'}`}
            >
              EN
            </button>
          </div>

          <a 
            href="https://m.me/bskhanhngan" 
            target="_blank" 
            rel="noopener noreferrer"
            className="ml-4 px-6 py-2.5 bg-brand-blue text-white rounded-full hover:bg-cyan-600 transition-all shadow-lg shadow-brand-blue/20"
          >
            {t.bookNow}
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ lang, onShowPackages }: { lang: 'vi' | 'en', onShowPackages: () => void }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const t = translations[lang].hero;

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop" 
          alt="L'OPIA Natural Spa Sanctuary" 
          className="w-full h-full object-cover brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-brand-dark/40 via-transparent to-brand-cream"></div>
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-8xl text-white mb-6 leading-tight">
            {t.title} <br />
            <span className="italic font-light">{t.subtitle}</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            {t.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onShowPackages}
              className="w-full sm:w-auto px-10 py-4 bg-brand-blue text-white rounded-full text-sm font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-xl shadow-brand-blue/30 flex items-center justify-center"
            >
              {t.explore}
            </button>
            <a 
              href="https://m.me/bskhanhngan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 border border-white text-white rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-all flex items-center justify-center"
            >
              {t.bookNow}
            </a>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-16 bg-linear-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

const ServicePackages = ({ lang, onClose }: { lang: 'vi' | 'en', onClose: () => void }) => {
  const [activeTab, setActiveTab] = useState<'packages' | 'all'>('all');
  const [activeCategory, setActiveCategory] = useState<string>('laser_hifu');
  const t = translations[lang];
  const pkgT = t.packages;
  const menuT = t.menu;
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-brand-dark/90 backdrop-blur-xl"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-7xl h-[90vh] overflow-hidden bg-brand-cream rounded-[40px] shadow-2xl flex flex-col"
      >
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 w-12 h-12 rounded-full bg-brand-dark/5 flex items-center justify-center text-brand-dark hover:bg-brand-blue hover:text-white transition-all z-10"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-16 overflow-y-auto flex-1">
          <div className="text-center mb-12">
            <span className="text-brand-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">{menuT.tag}</span>
            <h2 className="text-4xl md:text-6xl mb-6">{menuT.title}</h2>
            <div className="w-24 h-1 bg-brand-blue mx-auto mb-10"></div>
            
            {/* Tabs */}
            <div className="flex justify-center gap-4 mb-8">
              <button 
                onClick={() => setActiveTab('all')}
                className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === 'all' 
                    ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                    : 'bg-white text-brand-dark/40 hover:text-brand-blue'
                }`}
              >
                {menuT.tabs.all}
              </button>
              <button 
                onClick={() => setActiveTab('packages')}
                className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === 'packages' 
                    ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                    : 'bg-white text-brand-dark/40 hover:text-brand-blue'
                }`}
              >
                {menuT.tabs.packages}
              </button>
            </div>

            {/* Category Selector (Only for All Services) */}
            {activeTab === 'all' && (
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {Object.entries(menuT.categories).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                      activeCategory === key
                        ? 'bg-brand-gold text-white shadow-md'
                        : 'bg-brand-gold/10 text-brand-gold hover:bg-brand-gold/20'
                    }`}
                  >
                    {label as string}
                  </button>
                ))}
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'packages' ? (
              <motion.div 
                key="packages"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {pkgT.items.map((pkg, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`relative flex flex-col rounded-3xl border bg-white shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden ${
                      idx === 0 ? 'border-brand-blue/30 ring-1 ring-brand-blue/10' : 'border-brand-gold/10'
                    }`}
                  >
                    <div className="h-48 overflow-hidden relative">
                      <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-brand-dark/20"></div>
                      {pkg.highlight && (
                        <div className="absolute top-4 right-4 bg-brand-blue text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                          {pkg.highlight}
                        </div>
                      )}
                    </div>

                    <div className="p-8 flex-1 flex flex-col">
                      <div className="w-12 h-12 bg-brand-blue/5 rounded-2xl flex items-center justify-center text-brand-blue mb-6">
                        <pkg.icon size={24} />
                      </div>
                      
                      <h3 className="text-xl font-serif mb-4 h-14 flex items-center">{pkg.name}</h3>
                      
                      <div className="mb-8">
                        <div className="text-3xl font-bold text-brand-dark">{pkg.price}</div>
                        <div className="text-sm text-gray-400 line-through">{pkg.original}</div>
                      </div>
                      
                      <ul className="space-y-4 mb-10 flex-1">
                        {pkg.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-600">
                            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <button className={`w-full py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                        idx === 0 
                          ? 'bg-brand-blue text-white hover:bg-brand-dark shadow-lg shadow-brand-blue/20' 
                          : 'border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white'
                      }`}>
                        {pkgT.book}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                  {(menuT.items as any)[activeCategory].map((item: any, itemIdx: number) => (
                    <motion.div 
                      key={itemIdx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: itemIdx * 0.03 }}
                      className="group p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-brand-gold/10"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-brand-dark group-hover:text-brand-blue transition-colors">{item.name}</span>
                        <span className="text-xs font-bold text-brand-gold">{item.price}</span>
                      </div>
                      {item.desc && (
                        <p className="text-[10px] text-gray-400 leading-relaxed">{item.desc}</p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};


const Treatments = ({ lang }: { lang: 'vi' | 'en' }) => {
  const t = translations[lang].treatments;
  
  const services = [
    {
      icon: Wand2,
      title: t.medical.title,
      desc: t.medical.desc,
      color: "text-cyan-500",
      bg: "bg-cyan-50"
    },
    {
      icon: Waves,
      title: t.holistic.title,
      desc: t.holistic.desc,
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      icon: Sparkles,
      title: t.skincare.title,
      desc: t.skincare.desc,
      color: "text-indigo-500",
      bg: "bg-indigo-50"
    }
  ];

  return (
    <section id="treatments" className="py-24 px-6 bg-brand-cream/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            {t.tag}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl mb-6"
          >
            {t.title}
          </motion.h2>
          <div className="w-24 h-1 bg-brand-blue mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group p-10 rounded-[40px] bg-white border border-brand-gold/10 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-500"
            >
              <motion.div 
                whileHover={{ 
                  scale: 1.1, 
                  rotate: 5,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className={`w-16 h-16 ${service.bg} ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:shadow-lg transition-all`}
              >
                <service.icon size={32} />
              </motion.div>
              <h3 className="text-2xl mb-4 font-serif">{service.title}</h3>
              <p className="text-brand-dark/60 leading-relaxed mb-6">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = ({ lang }: { lang: 'vi' | 'en' }) => {
  const t = translations[lang].stats;
  return (
    <section className="bg-brand-dark py-20 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-brand-blue rounded-full animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
        {[
          { label: t.doctors, value: "3+" },
          { label: t.treatments, value: "50+" },
          { label: t.clients, value: "5k+" },
          { label: t.experience, value: "4+" }
        ].map((stat, idx) => (
          <div key={idx}>
            <div className="text-4xl md:text-5xl font-serif text-brand-blue mb-2">{stat.value}</div>
            <div className="text-xs uppercase tracking-widest text-white/50 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = ({ lang }: { lang: 'vi' | 'en' }) => {
  const t = translations[lang].footer;
  return (
    <footer id="contact" className="bg-brand-cream pt-24 pb-12 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div className="md:col-span-1">
            <div className="flex flex-col mb-8">
              <span className="text-3xl font-serif font-bold tracking-widest text-brand-blue">L'OPIA</span>
              <span className="text-xs tracking-[0.3em] font-medium text-brand-dark/60 uppercase">Medical & Aesthetics</span>
            </div>
            <p className="text-brand-dark/60 max-w-md leading-relaxed mb-8">
              {t.desc}
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest text-brand-gold">{t.contact}</h4>
            <ul className="space-y-4 text-brand-dark/70">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-blue shrink-0" />
                <span>11B Nguyễn Đình Chiểu, Đa Kao, <br />Sài Gòn, Hồ Chí Minh 700000</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-blue shrink-0" />
                <span>0869 797 979</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-brand-blue shrink-0" />
                <span>Mon - Sun: 9am - 8pm</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest text-brand-gold">Social Media</h4>
            <p className="text-sm text-brand-dark/60 mb-4">Follow us on social media for the latest updates and promotions.</p>
            <div className="flex gap-4">
               <a href="https://www.facebook.com/bskhanhngan" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-brand-dark/70 hover:text-brand-blue transition-colors">
                <Facebook size={20} />
                <span className="text-sm font-medium">Facebook</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-gold/10 flex flex-col md:row justify-between items-center gap-4 text-xs text-brand-dark/40 font-medium uppercase tracking-widest">
          <p>{t.rights}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-blue transition-colors">{t.privacy}</a>
            <a href="#" className="hover:text-brand-blue transition-colors">{t.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [lang, setLang] = useState<'vi' | 'en'>('vi');
  const [showPackages, setShowPackages] = useState(false);
  const t = translations[lang];

  return (
    <div className="min-h-screen">
      <Navbar lang={lang} setLang={setLang} onShowPackages={() => setShowPackages(true)} />
      <Hero lang={lang} onShowPackages={() => setShowPackages(true)} />
      
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">{t.philosophy.tag}</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">{t.philosophy.title}</h2>
            <p className="text-brand-dark/60 text-lg leading-relaxed mb-8">
              {t.philosophy.description}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-bold text-sm uppercase tracking-widest">{t.philosophy.certified}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <Sparkles size={20} />
                </div>
                <span className="font-bold text-sm uppercase tracking-widest">{t.philosophy.premium}</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop" 
                alt="Spa Treatment" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-blue rounded-3xl -z-10 hidden md:block"></div>
            <div className="absolute -top-10 -right-10 w-48 h-48 border-2 border-brand-gold rounded-3xl -z-10 hidden md:block"></div>
          </motion.div>
        </div>
      </section>

      <Treatments lang={lang} />

      <Stats lang={lang} />
      
      <AnimatePresence>
        {showPackages && (
          <ServicePackages lang={lang} onClose={() => setShowPackages(false)} />
        )}
      </AnimatePresence>
      
      <section id="ritual" className="py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl mb-12">{translations[lang].ritual.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=2070&auto=format&fit=crop"
            ].map((img, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 0.98 }}
                className="h-80 rounded-2xl overflow-hidden shadow-lg"
              >
                <img src={img} alt="Gallery" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
      <ScrollToTop />
    </div>
  );
}
