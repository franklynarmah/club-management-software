import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const CLUBS: Array<{
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category:
    | "ACADEMIC"
    | "TECH"
    | "ARTS"
    | "SPORTS"
    | "FAITH"
    | "CULTURE"
    | "SOCIAL"
    | "SCIENCE"
    | "OTHER";
}> = [
  {
    slug: "ug-tech-society",
    name: "UG Tech Society",
    tagline: "Code, build, ship.",
    description:
      "A community for students who want to build real software together: workshops, hackathons and project teams.",
    category: "TECH",
  },
  {
    slug: "legon-debate-union",
    name: "Legon Debate Union",
    tagline: "Argue better, think sharper.",
    description:
      "UG's competitive debate team, running weekly practice and representing the university at national tournaments.",
    category: "ACADEMIC",
  },
  {
    slug: "volta-dance-crew",
    name: "Volta Dance Crew",
    tagline: "Afrobeats, hip-hop, and everything in between.",
    description:
      "An open dance crew that choreographs and performs at campus events and inter-hall competitions.",
    category: "ARTS",
  },
  {
    slug: "ug-football-club",
    name: "UG Football Club",
    tagline: "One team, one campus.",
    description:
      "Campus-wide football club with weekly training and matches against other Ghanaian universities.",
    category: "SPORTS",
  },
  {
    slug: "campus-fellowship",
    name: "Campus Fellowship",
    tagline: "Faith, fellowship, growth.",
    description:
      "A student-led fellowship with weekly Bible study, prayer meetings and an annual retreat.",
    category: "FAITH",
  },
  {
    slug: "ug-photography-club",
    name: "UG Photography Club",
    tagline: "See campus differently.",
    description:
      "Students who shoot, edit and exhibit photography, with gear-sharing and monthly photo walks around Legon.",
    category: "ARTS",
  },
];

const STUDENT_NAMES = [
  "Ama Owusu",
  "Kofi Mensah",
  "Esi Boateng",
  "Kwame Asante",
  "Akosua Darko",
  "Yaw Appiah",
  "Abena Sarpong",
  "Kwabena Agyei",
  "Adwoa Nkrumah",
  "Kojo Antwi",
];

function slugEmail(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z\s]/g, "")
      .trim()
      .replace(/\s+/g, ".") + "@st.ug.edu.gh"
  );
}

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: "admin@ug.edu.gh" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@ug.edu.gh",
      role: "SUPER_ADMIN",
    },
  });

  const students = await Promise.all(
    STUDENT_NAMES.map((name) =>
      prisma.user.upsert({
        where: { email: slugEmail(name) },
        update: {},
        create: {
          name,
          email: slugEmail(name),
          role: "STUDENT",
        },
      }),
    ),
  );

  const clubs = await Promise.all(
    CLUBS.map((club) =>
      prisma.club.upsert({
        where: { slug: club.slug },
        update: {},
        create: { ...club, status: "APPROVED" },
      }),
    ),
  );

  // Give every club a president and a couple of active members, drawn from the seeded students.
  for (const [i, club] of clubs.entries()) {
    const president = students[i % students.length];
    const members = [
      students[(i + 1) % students.length],
      students[(i + 2) % students.length],
    ];

    await prisma.membership.upsert({
      where: { userId_clubId: { userId: president.id, clubId: club.id } },
      update: {},
      create: {
        userId: president.id,
        clubId: club.id,
        role: "PRESIDENT",
        status: "ACTIVE",
      },
    });

    for (const member of members) {
      await prisma.membership.upsert({
        where: { userId_clubId: { userId: member.id, clubId: club.id } },
        update: {},
        create: {
          userId: member.id,
          clubId: club.id,
          role: "MEMBER",
          status: "ACTIVE",
        },
      });
    }
  }

  // 12 events spread across the 6 clubs, half upcoming and half recently past.
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const club = clubs[i % clubs.length];
    const dayOffset = (i - 5) * 3; // spread roughly 2 weeks back to 3 weeks ahead
    const startsAt = new Date(now.getTime() + dayOffset * 24 * 60 * 60 * 1000);
    const endsAt = new Date(startsAt.getTime() + 2 * 60 * 60 * 1000);

    await prisma.event.create({
      data: {
        clubId: club.id,
        title: `${club.name} — General Meeting ${i + 1}`,
        description: `Open meeting for ${club.name}. All members and prospective members welcome.`,
        venue: "Great Hall Forecourt",
        startsAt,
        endsAt,
        capacity: 100,
      },
    });
  }

  console.log(
    `Seeded 1 admin, ${students.length} students, ${clubs.length} clubs and 12 events.`,
  );
  console.log(`Admin: ${admin.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
