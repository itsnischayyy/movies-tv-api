import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const entries = [
  // Movies
  {
    title: "Inception",
    type: "Movie",
    director: "Christopher Nolan",
    budget: 160.0,
    location: "USA, UK, France, Japan, Canada",
    duration: 148,
    year: 2010,
    genre: "Sci-Fi Thriller",
    rating: 8.8,
    is_favorite: true,
    description: "A thief who steals corporate secrets through the use of dream-sharing technology..."
  },
  {
    title: "Parasite",
    type: "Movie",
    director: "Bong Joon Ho",
    budget: 11.4,
    location: "South Korea",
    duration: 132,
    year: 2019,
    genre: "Thriller Comedy",
    rating: 8.5,
    is_favorite: true,
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship..."
  },
  {
    title: "Clerks",
    type: "Movie",
    director: "Kevin Smith",
    budget: 0.027,
    location: "New Jersey, USA",
    duration: 92,
    year: 1994,
    genre: "Independent Comedy",
    rating: 7.7,
    is_favorite: false,
    description: "A day in the lives of two convenience clerks named Dante and Randal."
  },
  // TV Shows
  {
    title: "Breaking Bad",
    type: "TV Show",
    director: "Vince Gilligan",
    location: "Albuquerque, New Mexico",
    duration: 49,
    year: 2008,
    genre: "Crime Drama",
    rating: 9.5,
    is_favorite: true,
    description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine..."
  },
  {
    title: "The Office (US)",
    type: "TV Show",
    director: "Greg Daniels",
    location: "Scranton, Pennsylvania",
    duration: 22,
    year: 2005,
    genre: "Sitcom Mockumentary",
    rating: 9.0,
    is_favorite: true,
    description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium."
  },
  {
    title: "Planet Earth II",
    type: "TV Show",
    director: "David Attenborough",
    location: "Worldwide",
    duration: 60,
    year: 2016,
    genre: "Documentary",
    rating: 9.5,
    is_favorite: true,
    description: "David Attenborough returns with a new wildlife documentary that shows life in a variety of habitats."
  }
];

async function main() {
  console.log(`Start seeding ...`);
  for (const entry of entries) {
    const e = await prisma.entry.create({
      data: entry as any,
    });
    console.log(`Created entry with id: ${e.id}`);
  }
  console.log(`Seeding finished.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });