// app/product/[id]/page.tsx
import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";

// Mock product data using the old structure
const products = [
  {
    id: 1,
    brand: "Apple",
    name: "iPhone 15 Pro Max",
    price: 1199.0,
    originalPrice: 1299.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiI2OCHtjrxb4B-zRhv2_TJNcmCgalh_otTTwaD5ESos1tYUP_VsvPYcSBLQFDt4cEFgWCBzSsgFPTe5C4dsfZ2p-WzWspFDCUjNDYJpPMjQ9Z6UOuzWwjPyhASEFnYf9w37YaofnJDt1NOOabaY3Iz5nQPLGyZZe3UH6GT01NfPdMu9rB7iMhJLvndJ9VxupF9Yv5DRJUi9lpe0VQELcfaKRxg6xmmdD34IqsuvyUKUJBlRFSoY1BiKojKf05z3CAY8zBB5WTb_0",
    imageAlt: "Titanium gray flagship smartphone front and back view",
    category: "Smartphones",
    tags: ["5G", "Premium", "New Arrival"],
    specs: {
      ram: "8 GB",
      storage: "256 GB",
      camera: "48MP",
      battery: "4422mAh",
      processor: "A17 Pro",
    },
    rating: 4.8,
    reviewCount: 342,
    isNew: true,
    description:
      "Engineered with precision and powered by the latest A17 Pro chip, the iPhone 15 Pro Max sets a new standard for mobile performance. Its 6.7-inch Super Retina XDR display offers breathtaking visuals with ProMotion technology.",
    longDescription:
      "The professional-grade triple camera system captures life's moments in stunning detail, even in low light. With 5G connectivity and an all-day battery life, you're always ready for what's next.",
    colors: [
      { name: "Natural Titanium", value: "#d4d4d4", active: true },
      { name: "Blue Titanium", value: "#1e3a8a" },
      { name: "Black Titanium", value: "#171717" },
      { name: "White Titanium", value: "#f5f5f5" },
    ],
    storage: [
      { size: "256 GB", description: "Standard", active: true },
      { size: "512 GB", description: "Popular", active: false },
      { size: "1 TB", description: "Ultimate", active: false },
    ],
    highlights: [
      { label: "Main Sensor", value: "48 MP" },
      { label: "Battery Life", value: "4,422 mAh" },
    ],
    ratingBreakdown: {
      5: 75,
      4: 15,
      3: 6,
      2: 2,
      1: 2,
    },
    images: {
      main: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiI2OCHtjrxb4B-zRhv2_TJNcmCgalh_otTTwaD5ESos1tYUP_VsvPYcSBLQFDt4cEFgWCBzSsgFPTe5C4dsfZ2p-WzWspFDCUjNDYJpPMjQ9Z6UOuzWwjPyhASEFnYf9w37YaofnJDt1NOOabaY3Iz5nQPLGyZZe3UH6GT01NfPdMu9rB7iMhJLvndJ9VxupF9Yv5DRJUi9lpe0VQELcfaKRxg6xmmdD34IqsuvyUKUJBlRFSoY1BiKojKf05z3CAY8zBB5WTb_0",
      thumbnails: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAiI2OCHtjrxb4B-zRhv2_TJNcmCgalh_otTTwaD5ESos1tYUP_VsvPYcSBLQFDt4cEFgWCBzSsgFPTe5C4dsfZ2p-WzWspFDCUjNDYJpPMjQ9Z6UOuzWwjPyhASEFnYf9w37YaofnJDt1NOOabaY3Iz5nQPLGyZZe3UH6GT01NfPdMu9rB7iMhJLvndJ9VxupF9Yv5DRJUi9lpe0VQELcfaKRxg6xmmdD34IqsuvyUKUJBlRFSoY1BiKojKf05z3CAY8zBB5WTb_0",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAiI2OCHtjrxb4B-zRhv2_TJNcmCgalh_otTTwaD5ESos1tYUP_VsvPYcSBLQFDt4cEFgWCBzSsgFPTe5C4dsfZ2p-WzWspFDCUjNDYJpPMjQ9Z6UOuzWwjPyhASEFnYf9w37YaofnJDt1NOOabaY3Iz5nQPLGyZZe3UH6GT01NfPdMu9rB7iMhJLvndJ9VxupF9Yv5DRJUi9lpe0VQELcfaKRxg6xmmdD34IqsuvyUKUJBlRFSoY1BiKojKf05z3CAY8zBB5WTb_0",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAiI2OCHtjrxb4B-zRhv2_TJNcmCgalh_otTTwaD5ESos1tYUP_VsvPYcSBLQFDt4cEFgWCBzSsgFPTe5C4dsfZ2p-WzWspFDCUjNDYJpPMjQ9Z6UOuzWwjPyhASEFnYf9w37YaofnJDt1NOOabaY3Iz5nQPLGyZZe3UH6GT01NfPdMu9rB7iMhJLvndJ9VxupF9Yv5DRJUi9lpe0VQELcfaKRxg6xmmdD34IqsuvyUKUJBlRFSoY1BiKojKf05z3CAY8zBB5WTb_0",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAiI2OCHtjrxb4B-zRhv2_TJNcmCgalh_otTTwaD5ESos1tYUP_VsvPYcSBLQFDt4cEFgWCBzSsgFPTe5C4dsfZ2p-WzWspFDCUjNDYJpPMjQ9Z6UOuzWwjPyhASEFnYf9w37YaofnJDt1NOOabaY3Iz5nQPLGyZZe3UH6GT01NfPdMu9rB7iMhJLvndJ9VxupF9Yv5DRJUi9lpe0VQELcfaKRxg6xmmdD34IqsuvyUKUJBlRFSoY1BiKojKf05z3CAY8zBB5WTb_0",
      ],
      alts: {
        main: "Titanium gray flagship smartphone front and back view",
        thumb1: "iPhone 15 Pro Max front view",
        thumb2: "iPhone 15 Pro Max back view",
        thumb3: "iPhone 15 Pro Max side view",
        thumb4: "iPhone 15 Pro Max in hand",
      },
    },
  },
  {
    id: 2,
    brand: "Samsung",
    name: "Galaxy S24 Ultra",
    price: 1299.99,
    originalPrice: 1499.99,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEwxi75JrmRBcFbvDRy_QnU3GN2bGa05gAUBXByVsw726lRUb_UY3WP28tU6jMH2wCxYb_q9gp4qzJBqgo8qntFCtVzyRRBWTF3fVTKFsuXv7VrkfjnWmrLX4eXyqJmUvmiK2zZLg8pUFDctaod9Wut01t6Mfeh2n0Me8I1FgMJVGyk77Qa6ZBk_YFMPvBkGjnZsN5NwYLf0McM9duI0Kr3_7Pysx-3YwHowAieeLq2Dk9meQrD0aYGYoDIA2O79qIvlqfZyvAul4",
    imageAlt:
      "Sleek black android flagship smartphone with multiple camera lenses",
    category: "Smartphones",
    tags: ["5G", "Premium", "S Pen"],
    specs: {
      ram: "12 GB",
      storage: "512 GB",
      camera: "200MP",
      battery: "5000mAh",
      processor: "Snapdragon 8 Gen 3",
    },
    rating: 4.9,
    reviewCount: 856,
    isNew: true,
    description:
      "Experience the ultimate smartphone with the Galaxy S24 Ultra. Featuring a built-in S Pen, 200MP camera, and the most powerful Snapdragon processor yet.",
    longDescription:
      "The Galaxy S24 Ultra redefines what's possible with AI-powered camera features, real-time translation, and the brightest display ever on a Galaxy device.",
    colors: [
      { name: "Titanium Black", value: "#1e1e1e", active: true },
      { name: "Titanium Gray", value: "#808080" },
      { name: "Titanium Violet", value: "#8b5cf6" },
      { name: "Titanium Yellow", value: "#fbbf24" },
    ],
    storage: [
      { size: "256 GB", description: "Standard", active: true },
      { size: "512 GB", description: "Popular", active: false },
      { size: "1 TB", description: "Ultimate", active: false },
    ],
    highlights: [
      { label: "Main Sensor", value: "200 MP" },
      { label: "Battery Life", value: "5,000 mAh" },
    ],
    ratingBreakdown: {
      5: 82,
      4: 12,
      3: 4,
      2: 1,
      1: 1,
    },
    images: {
      main: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEwxi75JrmRBcFbvDRy_QnU3GN2bGa05gAUBXByVsw726lRUb_UY3WP28tU6jMH2wCxYb_q9gp4qzJBqgo8qntFCtVzyRRBWTF3fVTKFsuXv7VrkfjnWmrLX4eXyqJmUvmiK2zZLg8pUFDctaod9Wut01t6Mfeh2n0Me8I1FgMJVGyk77Qa6ZBk_YFMPvBkGjnZsN5NwYLf0McM9duI0Kr3_7Pysx-3YwHowAieeLq2Dk9meQrD0aYGYoDIA2O79qIvlqfZyvAul4",
      thumbnails: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDEwxi75JrmRBcFbvDRy_QnU3GN2bGa05gAUBXByVsw726lRUb_UY3WP28tU6jMH2wCxYb_q9gp4qzJBqgo8qntFCtVzyRRBWTF3fVTKFsuXv7VrkfjnWmrLX4eXyqJmUvmiK2zZLg8pUFDctaod9Wut01t6Mfeh2n0Me8I1FgMJVGyk77Qa6ZBk_YFMPvBkGjnZsN5NwYLf0McM9duI0Kr3_7Pysx-3YwHowAieeLq2Dk9meQrD0aYGYoDIA2O79qIvlqfZyvAul4",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDEwxi75JrmRBcFbvDRy_QnU3GN2bGa05gAUBXByVsw726lRUb_UY3WP28tU6jMH2wCxYb_q9gp4qzJBqgo8qntFCtVzyRRBWTF3fVTKFsuXv7VrkfjnWmrLX4eXyqJmUvmiK2zZLg8pUFDctaod9Wut01t6Mfeh2n0Me8I1FgMJVGyk77Qa6ZBk_YFMPvBkGjnZsN5NwYLf0McM9duI0Kr3_7Pysx-3YwHowAieeLq2Dk9meQrD0aYGYoDIA2O79qIvlqfZyvAul4",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDEwxi75JrmRBcFbvDRy_QnU3GN2bGa05gAUBXByVsw726lRUb_UY3WP28tU6jMH2wCxYb_q9gp4qzJBqgo8qntFCtVzyRRBWTF3fVTKFsuXv7VrkfjnWmrLX4eXyqJmUvmiK2zZLg8pUFDctaod9Wut01t6Mfeh2n0Me8I1FgMJVGyk77Qa6ZBk_YFMPvBkGjnZsN5NwYLf0McM9duI0Kr3_7Pysx-3YwHowAieeLq2Dk9meQrD0aYGYoDIA2O79qIvlqfZyvAul4",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDEwxi75JrmRBcFbvDRy_QnU3GN2bGa05gAUBXByVsw726lRUb_UY3WP28tU6jMH2wCxYb_q9gp4qzJBqgo8qntFCtVzyRRBWTF3fVTKFsuXv7VrkfjnWmrLX4eXyqJmUvmiK2zZLg8pUFDctaod9Wut01t6Mfeh2n0Me8I1FgMJVGyk77Qa6ZBk_YFMPvBkGjnZsN5NwYLf0McM9duI0Kr3_7Pysx-3YwHowAieeLq2Dk9meQrD0aYGYoDIA2O79qIvlqfZyvAul4",
      ],
      alts: {
        main: "Sleek black android flagship smartphone with multiple camera lenses",
        thumb1: "Galaxy S24 Ultra front view",
        thumb2: "Galaxy S24 Ultra back view",
        thumb3: "Galaxy S24 Ultra with S Pen",
        thumb4: "Galaxy S24 Ultra in hand",
      },
    },
  },
  {
    id: 3,
    brand: "Google",
    name: "Pixel 8 Pro",
    price: 849.0,
    originalPrice: 999.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3KG6LUIK2hkuwe3BcEIlDh-rH4hQBiEnKe_oKQ4T_sMEJ9IcJ1sGFummF87CpMtnC70W7h-7sThlvhddk5R8wcvt3cP77fUpnmocPu2P7YwScXZEnR6iYVNrXY0f4SeJJwu7vZbr-bzGW4Jg2PXS1-_TNnNN0KFiAp9G7dQ6pJ6uMaqTVYlvWerF-TQVvzgdejqvsVKojkS0E2RC2Swjt5m4GsMSu2DvHEbjj00j6UMhCq068q6UViFUvCPnboE3TOgIErPAIYMQ",
    imageAlt: "Blue modern smartphone showing vibrant home screen",
    category: "Smartphones",
    tags: ["5G", "AI Features", "Sale -15%"],
    specs: {
      ram: "12 GB",
      storage: "128 GB",
      camera: "50MP",
      battery: "5050mAh",
      processor: "Tensor G3",
    },
    rating: 4.7,
    reviewCount: 589,
    isSale: true,
    salePercent: 15,
    description:
      "The Google Pixel 8 Pro is the most powerful Pixel yet, with advanced AI capabilities and the best camera on any Pixel device.",
    longDescription:
      "With Tensor G3, Google AI brings you smarter assistance, better photo and video quality, and new features that make your phone more personal and helpful.",
    colors: [
      { name: "Bay Blue", value: "#3b82f6", active: true },
      { name: "Porcelain", value: "#f5f5f4" },
      { name: "Obsidian", value: "#171717" },
    ],
    storage: [
      { size: "128 GB", description: "Standard", active: true },
      { size: "256 GB", description: "Popular", active: false },
      { size: "512 GB", description: "Ultimate", active: false },
    ],
    highlights: [
      { label: "Main Sensor", value: "50 MP" },
      { label: "Battery Life", value: "5,050 mAh" },
    ],
    ratingBreakdown: {
      5: 70,
      4: 20,
      3: 6,
      2: 2,
      1: 2,
    },
    images: {
      main: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3KG6LUIK2hkuwe3BcEIlDh-rH4hQBiEnKe_oKQ4T_sMEJ9IcJ1sGFummF87CpMtnC70W7h-7sThlvhddk5R8wcvt3cP77fUpnmocPu2P7YwScXZEnR6iYVNrXY0f4SeJJwu7vZbr-bzGW4Jg2PXS1-_TNnNN0KFiAp9G7dQ6pJ6uMaqTVYlvWerF-TQVvzgdejqvsVKojkS0E2RC2Swjt5m4GsMSu2DvHEbjj00j6UMhCq068q6UViFUvCPnboE3TOgIErPAIYMQ",
      thumbnails: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD3KG6LUIK2hkuwe3BcEIlDh-rH4hQBiEnKe_oKQ4T_sMEJ9IcJ1sGFummF87CpMtnC70W7h-7sThlvhddk5R8wcvt3cP77fUpnmocPu2P7YwScXZEnR6iYVNrXY0f4SeJJwu7vZbr-bzGW4Jg2PXS1-_TNnNN0KFiAp9G7dQ6pJ6uMaqTVYlvWerF-TQVvzgdejqvsVKojkS0E2RC2Swjt5m4GsMSu2DvHEbjj00j6UMhCq068q6UViFUvCPnboE3TOgIErPAIYMQ",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD3KG6LUIK2hkuwe3BcEIlDh-rH4hQBiEnKe_oKQ4T_sMEJ9IcJ1sGFummF87CpMtnC70W7h-7sThlvhddk5R8wcvt3cP77fUpnmocPu2P7YwScXZEnR6iYVNrXY0f4SeJJwu7vZbr-bzGW4Jg2PXS1-_TNnNN0KFiAp9G7dQ6pJ6uMaqTVYlvWerF-TQVvzgdejqvsVKojkS0E2RC2Swjt5m4GsMSu2DvHEbjj00j6UMhCq068q6UViFUvCPnboE3TOgIErPAIYMQ",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD3KG6LUIK2hkuwe3BcEIlDh-rH4hQBiEnKe_oKQ4T_sMEJ9IcJ1sGFummF87CpMtnC70W7h-7sThlvhddk5R8wcvt3cP77fUpnmocPu2P7YwScXZEnR6iYVNrXY0f4SeJJwu7vZbr-bzGW4Jg2PXS1-_TNnNN0KFiAp9G7dQ6pJ6uMaqTVYlvWerF-TQVvzgdejqvsVKojkS0E2RC2Swjt5m4GsMSu2DvHEbjj00j6UMhCq068q6UViFUvCPnboE3TOgIErPAIYMQ",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD3KG6LUIK2hkuwe3BcEIlDh-rH4hQBiEnKe_oKQ4T_sMEJ9IcJ1sGFummF87CpMtnC70W7h-7sThlvhddk5R8wcvt3cP77fUpnmocPu2P7YwScXZEnR6iYVNrXY0f4SeJJwu7vZbr-bzGW4Jg2PXS1-_TNnNN0KFiAp9G7dQ6pJ6uMaqTVYlvWerF-TQVvzgdejqvsVKojkS0E2RC2Swjt5m4GsMSu2DvHEbjj00j6UMhCq068q6UViFUvCPnboE3TOgIErPAIYMQ",
      ],
      alts: {
        main: "Blue modern smartphone showing vibrant home screen",
        thumb1: "Pixel 8 Pro front view",
        thumb2: "Pixel 8 Pro back view",
        thumb3: "Pixel 8 Pro camera array",
        thumb4: "Pixel 8 Pro in hand",
      },
    },
  },
  {
    id: 4,
    brand: "Apple",
    name: "iPhone 14 Plus",
    price: 799.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_bz4rEOnhCU8-nqEuDYzW32MHylXsEZM5hA4SsazLbTIoH0O_ck-fzFR_LrFNEH3J_35K8Q6nSYK2OXRp52CBPk8XF2lbdNqDfm-W5OrpbGhEcjMM2eE_Dzm67XXG7ENWasRKa_Vv4HmeVPNITxOnPlXZGUwW9n9arzSQiqtdtZY4bL2p0k0Mj6-xgR7YLhmv49-9BpsKC6qwNAd7Y2E3UGU_I_iCzMFQT8rHqaF1noELS8bzqB3LuJrRTp8tjMDRB-eQHKcZA",
    imageAlt: "Matte black high end smartphone with triple camera system",
    category: "Smartphones",
    tags: ["5G", "A15 Bionic"],
    specs: {
      ram: "6 GB",
      storage: "128 GB",
      camera: "12MP",
      battery: "4323mAh",
      processor: "A15 Bionic",
    },
    rating: 4.6,
    reviewCount: 421,
    description:
      "iPhone 14 Plus brings amazing battery life and powerful capabilities in a beautiful design.",
    longDescription:
      "With an advanced camera system for incredible photos in any light, and the A15 Bionic chip, it delivers smooth performance for everything you do.",
    colors: [
      { name: "Midnight", value: "#171717", active: true },
      { name: "Starlight", value: "#f5f5f5" },
      { name: "Purple", value: "#a855f7" },
      { name: "Red", value: "#ef4444" },
    ],
    storage: [
      { size: "128 GB", description: "Standard", active: true },
      { size: "256 GB", description: "Popular", active: false },
      { size: "512 GB", description: "Ultimate", active: false },
    ],
    highlights: [
      { label: "Main Sensor", value: "12 MP" },
      { label: "Battery Life", value: "4,323 mAh" },
    ],
    ratingBreakdown: {
      5: 68,
      4: 22,
      3: 6,
      2: 2,
      1: 2,
    },
    images: {
      main: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_bz4rEOnhCU8-nqEuDYzW32MHylXsEZM5hA4SsazLbTIoH0O_ck-fzFR_LrFNEH3J_35K8Q6nSYK2OXRp52CBPk8XF2lbdNqDfm-W5OrpbGhEcjMM2eE_Dzm67XXG7ENWasRKa_Vv4HmeVPNITxOnPlXZGUwW9n9arzSQiqtdtZY4bL2p0k0Mj6-xgR7YLhmv49-9BpsKC6qwNAd7Y2E3UGU_I_iCzMFQT8rHqaF1noELS8bzqB3LuJrRTp8tjMDRB-eQHKcZA",
      thumbnails: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_bz4rEOnhCU8-nqEuDYzW32MHylXsEZM5hA4SsazLbTIoH0O_ck-fzFR_LrFNEH3J_35K8Q6nSYK2OXRp52CBPk8XF2lbdNqDfm-W5OrpbGhEcjMM2eE_Dzm67XXG7ENWasRKa_Vv4HmeVPNITxOnPlXZGUwW9n9arzSQiqtdtZY4bL2p0k0Mj6-xgR7YLhmv49-9BpsKC6qwNAd7Y2E3UGU_I_iCzMFQT8rHqaF1noELS8bzqB3LuJrRTp8tjMDRB-eQHKcZA",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_bz4rEOnhCU8-nqEuDYzW32MHylXsEZM5hA4SsazLbTIoH0O_ck-fzFR_LrFNEH3J_35K8Q6nSYK2OXRp52CBPk8XF2lbdNqDfm-W5OrpbGhEcjMM2eE_Dzm67XXG7ENWasRKa_Vv4HmeVPNITxOnPlXZGUwW9n9arzSQiqtdtZY4bL2p0k0Mj6-xgR7YLhmv49-9BpsKC6qwNAd7Y2E3UGU_I_iCzMFQT8rHqaF1noELS8bzqB3LuJrRTp8tjMDRB-eQHKcZA",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_bz4rEOnhCU8-nqEuDYzW32MHylXsEZM5hA4SsazLbTIoH0O_ck-fzFR_LrFNEH3J_35K8Q6nSYK2OXRp52CBPk8XF2lbdNqDfm-W5OrpbGhEcjMM2eE_Dzm67XXG7ENWasRKa_Vv4HmeVPNITxOnPlXZGUwW9n9arzSQiqtdtZY4bL2p0k0Mj6-xgR7YLhmv49-9BpsKC6qwNAd7Y2E3UGU_I_iCzMFQT8rHqaF1noELS8bzqB3LuJrRTp8tjMDRB-eQHKcZA",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_bz4rEOnhCU8-nqEuDYzW32MHylXsEZM5hA4SsazLbTIoH0O_ck-fzFR_LrFNEH3J_35K8Q6nSYK2OXRp52CBPk8XF2lbdNqDfm-W5OrpbGhEcjMM2eE_Dzm67XXG7ENWasRKa_Vv4HmeVPNITxOnPlXZGUwW9n9arzSQiqtdtZY4bL2p0k0Mj6-xgR7YLhmv49-9BpsKC6qwNAd7Y2E3UGU_I_iCzMFQT8rHqaF1noELS8bzqB3LuJrRTp8tjMDRB-eQHKcZA",
      ],
      alts: {
        main: "Matte black high end smartphone with triple camera system",
        thumb1: "iPhone 14 Plus front view",
        thumb2: "iPhone 14 Plus back view",
        thumb3: "iPhone 14 Plus side view",
        thumb4: "iPhone 14 Plus in hand",
      },
    },
  },
  {
    id: 5,
    brand: "Xiaomi",
    name: "Xiaomi 14 Ultra",
    price: 999.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC11gMP2pznhw7Mzpf4QoJ1VNhtBHiPMubNpNEp3rYrcFSeHsgaemMb1h5srJ-IuQniBn5QPILNu_Iup-VjW3hroruv8pbgV2_JbezDH2AV8eI75kEJmQTkM4LjeOzEjhsMBYB9mYkAfqf3ewOXV_PLiLpsAvzSIUFVWOby13dwc2S4fCQmrbsqL8Z1CXcOXswJpgiOa2DdVe10UY8HyXWTPkbMTynQq9snokVcGu2l4Rml_BVTzSF95sIN-pZTGM6TIxc2ZYTruCs",
    imageAlt: "Minimalist smartphone in white finish",
    category: "Smartphones",
    tags: ["5G", "Leica Camera"],
    specs: {
      ram: "16 GB",
      storage: "512 GB",
      camera: "50MP Quad",
      battery: "5000mAh",
      processor: "Snapdragon 8 Gen 3",
    },
    rating: 4.5,
    reviewCount: 324,
    description:
      "Xiaomi 14 Ultra pushes boundaries with Leica optics and professional-grade photography capabilities.",
    longDescription:
      "Co-engineered with Leica, the quad-camera system captures stunning images with incredible detail and color accuracy.",
    colors: [
      { name: "White", value: "#ffffff", active: true },
      { name: "Black", value: "#171717" },
    ],
    storage: [{ size: "512 GB", description: "Standard", active: true }],
    highlights: [
      { label: "Main Sensor", value: "50 MP Quad" },
      { label: "Battery Life", value: "5,000 mAh" },
    ],
    ratingBreakdown: {
      5: 60,
      4: 25,
      3: 8,
      2: 4,
      1: 3,
    },
    images: {
      main: "https://lh3.googleusercontent.com/aida-public/AB6AXuC11gMP2pznhw7Mzpf4QoJ1VNhtBHiPMubNpNEp3rYrcFSeHsgaemMb1h5srJ-IuQniBn5QPILNu_Iup-VjW3hroruv8pbgV2_JbezDH2AV8eI75kEJmQTkM4LjeOzEjhsMBYB9mYkAfqf3ewOXV_PLiLpsAvzSIUFVWOby13dwc2S4fCQmrbsqL8Z1CXcOXswJpgiOa2DdVe10UY8HyXWTPkbMTynQq9snokVcGu2l4Rml_BVTzSF95sIN-pZTGM6TIxc2ZYTruCs",
      thumbnails: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC11gMP2pznhw7Mzpf4QoJ1VNhtBHiPMubNpNEp3rYrcFSeHsgaemMb1h5srJ-IuQniBn5QPILNu_Iup-VjW3hroruv8pbgV2_JbezDH2AV8eI75kEJmQTkM4LjeOzEjhsMBYB9mYkAfqf3ewOXV_PLiLpsAvzSIUFVWOby13dwc2S4fCQmrbsqL8Z1CXcOXswJpgiOa2DdVe10UY8HyXWTPkbMTynQq9snokVcGu2l4Rml_BVTzSF95sIN-pZTGM6TIxc2ZYTruCs",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC11gMP2pznhw7Mzpf4QoJ1VNhtBHiPMubNpNEp3rYrcFSeHsgaemMb1h5srJ-IuQniBn5QPILNu_Iup-VjW3hroruv8pbgV2_JbezDH2AV8eI75kEJmQTkM4LjeOzEjhsMBYB9mYkAfqf3ewOXV_PLiLpsAvzSIUFVWOby13dwc2S4fCQmrbsqL8Z1CXcOXswJpgiOa2DdVe10UY8HyXWTPkbMTynQq9snokVcGu2l4Rml_BVTzSF95sIN-pZTGM6TIxc2ZYTruCs",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC11gMP2pznhw7Mzpf4QoJ1VNhtBHiPMubNpNEp3rYrcFSeHsgaemMb1h5srJ-IuQniBn5QPILNu_Iup-VjW3hroruv8pbgV2_JbezDH2AV8eI75kEJmQTkM4LjeOzEjhsMBYB9mYkAfqf3ewOXV_PLiLpsAvzSIUFVWOby13dwc2S4fCQmrbsqL8Z1CXcOXswJpgiOa2DdVe10UY8HyXWTPkbMTynQq9snokVcGu2l4Rml_BVTzSF95sIN-pZTGM6TIxc2ZYTruCs",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC11gMP2pznhw7Mzpf4QoJ1VNhtBHiPMubNpNEp3rYrcFSeHsgaemMb1h5srJ-IuQniBn5QPILNu_Iup-VjW3hroruv8pbgV2_JbezDH2AV8eI75kEJmQTkM4LjeOzEjhsMBYB9mYkAfqf3ewOXV_PLiLpsAvzSIUFVWOby13dwc2S4fCQmrbsqL8Z1CXcOXswJpgiOa2DdVe10UY8HyXWTPkbMTynQq9snokVcGu2l4Rml_BVTzSF95sIN-pZTGM6TIxc2ZYTruCs",
      ],
      alts: {
        main: "Minimalist smartphone in white finish",
        thumb1: "Xiaomi 14 Ultra front view",
        thumb2: "Xiaomi 14 Ultra back view",
        thumb3: "Xiaomi 14 Ultra camera detail",
        thumb4: "Xiaomi 14 Ultra in hand",
      },
    },
  },
  {
    id: 6,
    brand: "Samsung",
    name: "Galaxy A54 5G",
    price: 449.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuArkE6ixeJHOE4H6zx37ds9OLlvDQ9nfGCrUdq-EyTNdGIO3xlcPMyXEr9Klar2klaBYHQ6O8QJNgDNcBdUMHNs_j5V9SO04ZeEdvGijzZ64GeZYZjWta0HOACZaSPryX10pzM8Z-_Mw8XR-W7O9x-vb_1e7ysePYqiHj5mj1ptpJMhR97f8ucNVjIiaZ0txnamIqMrU_QCm5oS07X6Pq2Cu1dsaw242HGOd9HLIbN3o966HFCmqb1vbfvqQgvgn0G9Int5wW7mELw",
    imageAlt: "Light violet smartphone with smooth finish",
    category: "Smartphones",
    tags: ["5G", "Mid-range"],
    specs: {
      ram: "6 GB",
      storage: "128 GB",
      camera: "50MP",
      battery: "5000mAh",
      processor: "Exynos 1380",
    },
    rating: 4.4,
    reviewCount: 312,
    description:
      "Galaxy A54 5G brings premium features at an accessible price point.",
    longDescription:
      "With a 50MP main camera, Super AMOLED display, and all-day battery life, it's perfect for everyday use.",
    colors: [
      { name: "Awesome Violet", value: "#8b5cf6", active: true },
      { name: "Awesome Lime", value: "#84cc16" },
      { name: "Awesome Graphite", value: "#374151" },
      { name: "Awesome White", value: "#f5f5f5" },
    ],
    storage: [
      { size: "128 GB", description: "Standard", active: true },
      { size: "256 GB", description: "Popular", active: false },
    ],
    highlights: [
      { label: "Main Sensor", value: "50 MP" },
      { label: "Battery Life", value: "5,000 mAh" },
    ],
    ratingBreakdown: {
      5: 55,
      4: 30,
      3: 8,
      2: 4,
      1: 3,
    },
    images: {
      main: "https://lh3.googleusercontent.com/aida-public/AB6AXuArkE6ixeJHOE4H6zx37ds9OLlvDQ9nfGCrUdq-EyTNdGIO3xlcPMyXEr9Klar2klaBYHQ6O8QJNgDNcBdUMHNs_j5V9SO04ZeEdvGijzZ64GeZYZjWta0HOACZaSPryX10pzM8Z-_Mw8XR-W7O9x-vb_1e7ysePYqiHj5mj1ptpJMhR97f8ucNVjIiaZ0txnamIqMrU_QCm5oS07X6Pq2Cu1dsaw242HGOd9HLIbN3o966HFCmqb1vbfvqQgvgn0G9Int5wW7mELw",
      thumbnails: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuArkE6ixeJHOE4H6zx37ds9OLlvDQ9nfGCrUdq-EyTNdGIO3xlcPMyXEr9Klar2klaBYHQ6O8QJNgDNcBdUMHNs_j5V9SO04ZeEdvGijzZ64GeZYZjWta0HOACZaSPryX10pzM8Z-_Mw8XR-W7O9x-vb_1e7ysePYqiHj5mj1ptpJMhR97f8ucNVjIiaZ0txnamIqMrU_QCm5oS07X6Pq2Cu1dsaw242HGOd9HLIbN3o966HFCmqb1vbfvqQgvgn0G9Int5wW7mELw",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuArkE6ixeJHOE4H6zx37ds9OLlvDQ9nfGCrUdq-EyTNdGIO3xlcPMyXEr9Klar2klaBYHQ6O8QJNgDNcBdUMHNs_j5V9SO04ZeEdvGijzZ64GeZYZjWta0HOACZaSPryX10pzM8Z-_Mw8XR-W7O9x-vb_1e7ysePYqiHj5mj1ptpJMhR97f8ucNVjIiaZ0txnamIqMrU_QCm5oS07X6Pq2Cu1dsaw242HGOd9HLIbN3o966HFCmqb1vbfvqQgvgn0G9Int5wW7mELw",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuArkE6ixeJHOE4H6zx37ds9OLlvDQ9nfGCrUdq-EyTNdGIO3xlcPMyXEr9Klar2klaBYHQ6O8QJNgDNcBdUMHNs_j5V9SO04ZeEdvGijzZ64GeZYZjWta0HOACZaSPryX10pzM8Z-_Mw8XR-W7O9x-vb_1e7ysePYqiHj5mj1ptpJMhR97f8ucNVjIiaZ0txnamIqMrU_QCm5oS07X6Pq2Cu1dsaw242HGOd9HLIbN3o966HFCmqb1vbfvqQgvgn0G9Int5wW7mELw",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuArkE6ixeJHOE4H6zx37ds9OLlvDQ9nfGCrUdq-EyTNdGIO3xlcPMyXEr9Klar2klaBYHQ6O8QJNgDNcBdUMHNs_j5V9SO04ZeEdvGijzZ64GeZYZjWta0HOACZaSPryX10pzM8Z-_Mw8XR-W7O9x-vb_1e7ysePYqiHj5mj1ptpJMhR97f8ucNVjIiaZ0txnamIqMrU_QCm5oS07X6Pq2Cu1dsaw242HGOd9HLIbN3o966HFCmqb1vbfvqQgvgn0G9Int5wW7mELw",
      ],
      alts: {
        main: "Light violet smartphone with smooth finish",
        thumb1: "Galaxy A54 front view",
        thumb2: "Galaxy A54 back view",
        thumb3: "Galaxy A54 camera",
        thumb4: "Galaxy A54 in hand",
      },
    },
  },
];

// Helper function to find product by ID
const findProductById = (id: string) => {
  // Handle both string and number IDs
  const productId = parseInt(id) || id;
  return products.find((p) => p.id === productId);
};

// Get similar products (same category, exclude current product)
const getSimilarProducts = (
  currentProductId: number | string,
  category: string,
  limit: number = 4,
) => {
  return products
    .filter((p) => p.id !== currentProductId && p.category === category)
    .slice(0, limit)
    .map((product) => ({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice,
      rating: product.rating,
      reviewCount: product.reviewCount,
      category: product.category,
      image: product.image,
      imageAlt: product.imageAlt,
      specs: product.specs,
      isNew: product.isNew,
      isSale: product.isSale,
      salePercent: product.salePercent,
    }));
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product: any = findProductById(id);

  if (!product) {
    notFound();
  }

  const similarProducts: any = getSimilarProducts(product.id, product.category);

  return <ProductClient product={product} similarProducts={similarProducts} />;
}
