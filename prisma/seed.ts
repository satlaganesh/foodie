import { PrismaClient } from '../node_modules/@prisma/client'

declare const process: { exit(code?: number): void }

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding restaurants...')

  await prisma.restaurant.createMany({
    data: [
      {
        name: "Paradise Biryani",
        description: "Hyderabad's most iconic biryani restaurant since 1953",
        cuisineTypes: ["Biryani", "Hyderabadi", "North Indian"],
        imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=200&fit=crop",
        lat: 17.3850,
        lng: 78.4867,
        address: "MG Road, Secunderabad, Hyderabad",
        avgRating: 4.5,
        reviewCount: 2300,
        isOpen: true,
        deliveryFee: 30,
        minOrderAmount: 200,
        deliveryRadius: 5.0
      },
      {
        name: "Shah Ghouse",
        description: "Famous for Hyderabadi dum biryani and haleem",
        cuisineTypes: ["Biryani", "Haleem", "Kebabs"],
        imageUrl: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=200&fit=crop",
        lat: 17.3616,
        lng: 78.4747,
        address: "Tolichowki, Hyderabad",
        avgRating: 4.3,
        reviewCount: 1800,
        isOpen: true,
        deliveryFee: 25,
        minOrderAmount: 150,
        deliveryRadius: 4.0
      },
      {
        name: "Chutneys",
        description: "Best South Indian breakfast and tiffins in Hyderabad",
        cuisineTypes: ["South Indian", "Breakfast", "Tiffins"],
        imageUrl: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=200&fit=crop",
        lat: 17.4156,
        lng: 78.4347,
        address: "Jubilee Hills, Hyderabad",
        avgRating: 4.6,
        reviewCount: 3100,
        isOpen: true,
        deliveryFee: 20,
        minOrderAmount: 100,
        deliveryRadius: 3.0
      },
      {
        name: "Cream Stone",
        description: "Premium ice cream and desserts with 100+ flavours",
        cuisineTypes: ["Desserts", "Ice Cream", "Shakes"],
        imageUrl: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=200&fit=crop",
        lat: 17.4399,
        lng: 78.3489,
        address: "Gachibowli, Hyderabad",
        avgRating: 4.4,
        reviewCount: 980,
        isOpen: true,
        deliveryFee: 15,
        minOrderAmount: 100,
        deliveryRadius: 3.0
      },
      {
        name: "Pista House",
        description: "Original Hyderabadi haleem and biryani since 1997",
        cuisineTypes: ["Biryani", "Haleem", "Kebabs"],
        imageUrl: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&h=200&fit=crop",
        lat: 17.3948,
        lng: 78.4998,
        address: "Nampally, Hyderabad",
        avgRating: 4.2,
        reviewCount: 1500,
        isOpen: true,
        deliveryFee: 30,
        minOrderAmount: 150,
        deliveryRadius: 5.0
      }
    ]
  })

  console.log('✅ 5 restaurants seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })