import { prisma } from '../src/lib/db';
import { apps } from '../src/data/apps';

async function main() {
  console.log('Seeding database...');
  for (const app of apps) {
    await prisma.app.upsert({
      where: { id: app.id },
      update: {},
      create: {
        id: app.id,
        title: app.title,
        shortDescription: app.shortDescription,
        description: app.description,
        tag: app.tag,
        icon: app.icon,
        features: JSON.stringify(app.features),
        playStore: app.links.playStore || null,
        appStore: app.links.appStore || null,
        screenshots: JSON.stringify(app.screenshots || []),
      },
    });
  }
  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
