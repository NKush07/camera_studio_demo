export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

export const categories = [
  "All",
  "Weddings",
  "Pre-Wedding",
  "Maternity",
  "Baby & Kids",
  "Fashion",
  "Events",
  "Corporate",
  "Product",
];

export const galleryImages: GalleryImage[] = [
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800", alt: "Wedding ceremony", category: "Weddings" },
  { src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800", alt: "Wedding couple", category: "Weddings" },
  { src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800", alt: "Wedding details", category: "Weddings" },
  { src: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=800", alt: "Pre-wedding shoot", category: "Pre-Wedding" },
  { src: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=800", alt: "Couple portrait", category: "Pre-Wedding" },
  { src: "https://images.unsplash.com/photo-1493894473891-10fc1e5dbd22?w=800", alt: "Maternity portrait", category: "Maternity" },
  { src: "https://images.unsplash.com/photo-1544126592-807ade215a0b?w=800", alt: "Maternity glow", category: "Maternity" },
  { src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800", alt: "Baby portrait", category: "Baby & Kids" },
  { src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800", alt: "Kids photography", category: "Baby & Kids" },
  { src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800", alt: "Fashion editorial", category: "Fashion" },
  { src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800", alt: "Fashion portrait", category: "Fashion" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800", alt: "Corporate event", category: "Events" },
  { src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800", alt: "Conference", category: "Corporate" },
  { src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800", alt: "Product shot", category: "Product" },
  { src: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=800", alt: "Product detail", category: "Product" },
];

export const testimonials = [
  { name: "Priya & Rahul", text: "Studio Vanguard captured our wedding day perfectly. Every emotion, every detail — pure magic.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
  { name: "Ananya S.", text: "My maternity shoot was an incredible experience. The photos are absolutely breathtaking.", rating: 5, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" },
  { name: "Vikram K.", text: "Professional, creative, and extremely talented. Our corporate event coverage was outstanding.", rating: 5, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" },
  { name: "Meera & Aditya", text: "Our pre-wedding shoot in Udaipur was a dream come true. Highly recommend!", rating: 5, image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100" },
];

export const services = [
  { title: "Wedding Photography", description: "Complete coverage of your special day with cinematic storytelling, candid moments, and timeless portraits.", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600", price: "From ₹75,000" },
  { title: "Pre-Wedding Shoots", description: "Romantic destination shoots that capture the excitement and love before your big day.", image: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=600", price: "From ₹35,000" },
  { title: "Maternity Photography", description: "Elegant and intimate sessions celebrating the beauty of motherhood.", image: "https://images.unsplash.com/photo-1493894473891-10fc1e5dbd22?w=600", price: "From ₹15,000" },
  { title: "Baby & Kids", description: "Adorable milestone sessions capturing your little one's precious moments.", image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600", price: "From ₹10,000" },
  { title: "Fashion & Portfolio", description: "High-end editorial and portfolio shoots for models, actors, and professionals.", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600", price: "From ₹20,000" },
  { title: "Corporate & Events", description: "Professional event coverage, headshots, and corporate branding photography.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600", price: "From ₹25,000" },
];
