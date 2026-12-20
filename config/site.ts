export const siteConfig = {
  name: "Kamea",
  description: "Thoughtfully selected lifestyle pieces, gifts, and handmade-inspired finds for everyday living.",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "233505698067",
  currency: "GHS",
  locale: "en-GH",
  contactEmail: process.env.KAMEA_OWNER_EMAIL?.trim() || "kamea.anc@gmail.com",
  phone: "+233 00 000 0000",
  address: "Accra, Ghana",
  socials: { Instagram: "https://instagram.com", Facebook: "https://facebook.com", TikTok: "https://tiktok.com" },
};
