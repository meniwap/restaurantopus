import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.dish.deleteMany();
  await prisma.category.deleteMany();

  // Create categories
  const appetizers = await prisma.category.create({
    data: { name: "מנות ראשונות", displayOrder: 1 },
  });
  const mains = await prisma.category.create({
    data: { name: "מנות עיקריות", displayOrder: 2 },
  });
  const pasta = await prisma.category.create({
    data: { name: "פסטות", displayOrder: 3 },
  });
  const salads = await prisma.category.create({
    data: { name: "סלטים", displayOrder: 4 },
  });
  const desserts = await prisma.category.create({
    data: { name: "קינוחים", displayOrder: 5 },
  });
  const beverages = await prisma.category.create({
    data: { name: "משקאות", displayOrder: 6 },
  });

  // Create dishes
  const dishes = await Promise.all([
    // Appetizers
    prisma.dish.create({
      data: {
        name: "קלמרי פריך",
        description: "טבעות קלמרי בציפוי פריך קל, מוגשות עם רוטב מרינרה ופלחי לימון",
        price: 48,
        imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&h=350&fit=crop",
        categoryId: appetizers.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "ברוסקטה טריו",
        description: "לחם צ'אבטה קלוי עם שלושה טופינגים: עגבנייה ובזיליקום, פלפל קלוי וטפנד זיתים",
        price: 42,
        imageUrl: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500&h=350&fit=crop",
        categoryId: appetizers.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "מרק היום",
        description: "מרק טרי של השף, מוגש עם לחם כפרי",
        price: 36,
        imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&h=350&fit=crop",
        categoryId: appetizers.id,
      },
    }),
    // Main Courses
    prisma.dish.create({
      data: {
        name: "סלמון צלוי",
        description: "פילה סלמון אטלנטי עם חמאת עשבי תיבול, תפוחי אדמה צלויים וירקות עונתיים",
        price: 89,
        imageUrl: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&h=350&fit=crop",
        categoryId: mains.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "אנטריקוט",
        description: "אנטריקוט 300 גרם צלוי על האש עם רדוקציית יין אדום ופירה טראפל",
        price: 128,
        imageUrl: "https://images.unsplash.com/photo-1558030006-450675393462?w=500&h=350&fit=crop",
        categoryId: mains.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "חזה עוף מרסלה",
        description: "חזה עוף צרוב במחבת עם רוטב מרסלה פטריות ותרד שום",
        price: 72,
        imageUrl: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500&h=350&fit=crop",
        categoryId: mains.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "צלעות טלה",
        description: "צלעות טלה ניו זילנד עם ז'וס רוזמרין, ירקות שורש צלויים ופסטו נענע",
        price: 118,
        imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&h=350&fit=crop",
        categoryId: mains.id,
      },
    }),
    // Pasta
    prisma.dish.create({
      data: {
        name: "ספגטי קרבונרה",
        description: "פסטה רומאית קלאסית עם גואנצ'אלה, פקורינו, ביצה ופלפל שחור",
        price: 62,
        imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&h=350&fit=crop",
        categoryId: pasta.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "פנה אראביאטה",
        description: "פנה ברוטב עגבניות חריף עם צ'ילי טרי, שום ובזיליקום",
        price: 54,
        imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&h=350&fit=crop",
        categoryId: pasta.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "לינגוויני לובסטר",
        description: "לינגוויני טרי עם זנב לובסטר, עגבניות שרי ורוטב חמאה יין לבן",
        price: 108,
        imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&h=350&fit=crop",
        categoryId: pasta.id,
      },
    }),
    // Salads
    prisma.dish.create({
      data: {
        name: "סלט קיסר",
        description: "חסה רומית, קרוטונים ביתיים, פרמזן ורוטב קיסר קלאסי",
        price: 46,
        imageUrl: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&h=350&fit=crop",
        categoryId: salads.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "בול ים תיכוני",
        description: "ירקות עלים, פטה, זיתים, מלפפון, עגבנייה, בצל סגול ויניגרט לימון-אורגנו",
        price: 52,
        imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&h=350&fit=crop",
        categoryId: salads.id,
      },
    }),
    // Desserts
    prisma.dish.create({
      data: {
        name: "טירמיסו",
        description: "קינוח איטלקי קלאסי עם ביסקוויטים ספוגי אספרסו וקרם מסקרפונה",
        price: 42,
        imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=350&fit=crop",
        categoryId: desserts.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "סופלה שוקולד",
        description: "עוגת שוקולד חמה עם לב נוזלי, מוגשת עם ג'לאטו וניל",
        price: 48,
        imageUrl: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&h=350&fit=crop",
        categoryId: desserts.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "פנה קוטה",
        description: "פנה קוטה וניל עם קומפוט פירות יער",
        price: 38,
        imageUrl: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=350&fit=crop",
        categoryId: desserts.id,
      },
    }),
    // Beverages
    prisma.dish.create({
      data: {
        name: "לימונדה טרייה",
        description: "לימונדה ביתית עם נענע טרייה",
        price: 18,
        imageUrl: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500&h=350&fit=crop",
        categoryId: beverages.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "אספרסו כפול",
        description: "שוט כפול של אספרסו איטלקי",
        price: 14,
        imageUrl: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500&h=350&fit=crop",
        categoryId: beverages.id,
      },
    }),
    prisma.dish.create({
      data: {
        name: "מים מוגזים",
        description: "סן פלגרינו 750 מ\"ל",
        price: 16,
        imageUrl: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&h=350&fit=crop",
        categoryId: beverages.id,
      },
    }),
  ]);

  // Create sample orders
  const order1 = await prisma.order.create({
    data: {
      orderNumber: "ORD-A1B2",
      customerName: "דני כהן",
      customerPhone: "050-1234567",
      notes: "בלי בצל בבקשה",
      status: "new",
      totalAmount: 161,
      items: {
        create: [
          { dishId: dishes[0].id, dishName: dishes[0].name, price: dishes[0].price, quantity: 1 },
          { dishId: dishes[3].id, dishName: dishes[3].name, price: dishes[3].price, quantity: 1 },
          { dishId: dishes[16].id, dishName: dishes[16].name, price: dishes[16].price, quantity: 1 },
        ],
      },
    },
  });

  const order2 = await prisma.order.create({
    data: {
      orderNumber: "ORD-C3D4",
      customerName: "מיכל לוי",
      customerPhone: "052-9876543",
      notes: "",
      status: "preparing",
      totalAmount: 176,
      items: {
        create: [
          { dishId: dishes[7].id, dishName: dishes[7].name, price: dishes[7].price, quantity: 2 },
          { dishId: dishes[11].id, dishName: dishes[11].name, price: dishes[11].price, quantity: 1 },
        ],
      },
    },
  });

  const order3 = await prisma.order.create({
    data: {
      orderNumber: "ORD-E5F6",
      customerName: "יוסי אברהם",
      customerPhone: "054-5551234",
      notes: "מנה ללא גלוטן אם אפשר",
      status: "ready",
      totalAmount: 246,
      items: {
        create: [
          { dishId: dishes[4].id, dishName: dishes[4].name, price: dishes[4].price, quantity: 1 },
          { dishId: dishes[9].id, dishName: dishes[9].name, price: dishes[9].price, quantity: 1 },
          { dishId: dishes[15].id, dishName: dishes[15].name, price: dishes[15].price, quantity: 2 },
        ],
      },
    },
  });

  console.log("Seed data created successfully!");
  console.log(`Categories: ${6}`);
  console.log(`Dishes: ${dishes.length}`);
  console.log(`Orders: 3`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
