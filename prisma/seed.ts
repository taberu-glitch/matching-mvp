import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ==================== カテゴリマスタ ====================
const groups = [
  { id: "cleaning", name: "ハウスクリーニング", sortOrder: 1 },
  { id: "disposal", name: "不用品回収", sortOrder: 2 },
  { id: "moving", name: "引越し", sortOrder: 3 },
  { id: "gardening", name: "剪定・造園", sortOrder: 4 },
  { id: "pest", name: "害虫・害獣駆除", sortOrder: 5 },
  { id: "security", name: "鍵と防犯", sortOrder: 6 },
  { id: "reform", name: "リフォーム", sortOrder: 7 },
  { id: "appliance", name: "家電取り付け・設定", sortOrder: 8 },
  { id: "plumbing", name: "水道メンテナンス", sortOrder: 9 },
  { id: "pet", name: "ペット関連", sortOrder: 10 },
  { id: "entertainment", name: "エンターテイメント", sortOrder: 11 },
  { id: "wellness", name: "ウェルネス", sortOrder: 12 },
  { id: "automotive", name: "自動車関連", sortOrder: 13 },
  { id: "other", name: "その他", sortOrder: 14 },
];

const categories = [
  // cleaning
  { slug: "aircon-cleaning", name: "エアコンクリーニング", groupId: "cleaning" },
  { slug: "bath-cleaning", name: "お風呂クリーニング", groupId: "cleaning" },
  { slug: "kitchen-cleaning", name: "キッチンクリーニング", groupId: "cleaning" },
  { slug: "house-cleaning", name: "ハウスクリーニング", groupId: "cleaning" },
  { slug: "water-cleaning", name: "水回りクリーニング", groupId: "cleaning" },
  // disposal
  { slug: "disposal", name: "不用品回収", groupId: "disposal" },
  { slug: "estate-cleanup", name: "遺品整理", groupId: "disposal" },
  // moving
  { slug: "moving", name: "格安引越し", groupId: "moving" },
  { slug: "piano-moving", name: "ピアノ運送", groupId: "moving" },
  // gardening
  { slug: "tree-trimming", name: "庭木の剪定", groupId: "gardening" },
  { slug: "lawn-mowing", name: "草刈り", groupId: "gardening" },
  { slug: "sodding", name: "芝張り", groupId: "gardening" },
  // pest
  { slug: "pest-control", name: "害虫駆除", groupId: "pest" },
  { slug: "wildlife-control", name: "害獣駆除", groupId: "pest" },
  // security
  { slug: "locksmith", name: "鍵交換", groupId: "security" },
  { slug: "security-camera", name: "防犯カメラ設置", groupId: "security" },
  // reform
  { slug: "wallpaper", name: "壁紙張替え", groupId: "reform" },
  { slug: "screen-replacement", name: "網戸張替え", groupId: "reform" },
  { slug: "tatami", name: "畳張替え", groupId: "reform" },
  { slug: "water-heater", name: "給湯器交換", groupId: "reform" },
  { slug: "exterior-painting", name: "外壁塗装", groupId: "reform" },
  { slug: "roof-repair", name: "屋根修理", groupId: "reform" },
  // appliance
  { slug: "aircon-install", name: "エアコン取り付け", groupId: "appliance" },
  { slug: "aircon-removal", name: "エアコン取り外し", groupId: "appliance" },
  { slug: "washer-install", name: "洗濯機設置", groupId: "appliance" },
  { slug: "antenna-install", name: "アンテナ工事", groupId: "appliance" },
  { slug: "lighting-install", name: "照明取り付け", groupId: "appliance" },
  // plumbing
  { slug: "faucet-replacement", name: "水栓交換", groupId: "plumbing" },
  { slug: "drain-cleaning", name: "水道つまり修理", groupId: "plumbing" },
  { slug: "leak-repair", name: "水漏れ修理", groupId: "plumbing" },
  // pet
  { slug: "pet-sitting", name: "ペットシッター", groupId: "pet" },
  { slug: "pet-grooming", name: "ペットトリミング", groupId: "pet" },
  // other
  { slug: "grave-visit", name: "お墓参り代行", groupId: "other" },
  { slug: "snow-removal", name: "雪かき代行", groupId: "other" },
];

// ==================== エリアマスタ ====================
const prefectures = [
  { id: "13", name: "東京都" },
  { id: "14", name: "神奈川県" },
  { id: "12", name: "千葉県" },
  { id: "11", name: "埼玉県" },
  { id: "27", name: "大阪府" },
  { id: "28", name: "兵庫県" },
  { id: "26", name: "京都府" },
  { id: "23", name: "愛知県" },
];

const cities: Record<string, string[]> = {
  "13": ["千代田区", "中央区", "港区", "新宿区", "渋谷区", "世田谷区", "品川区", "目黒区", "豊島区", "中野区"],
  "14": ["横浜市", "川崎市", "相模原市", "藤沢市"],
  "12": ["千葉市", "船橋市", "松戸市", "市川市"],
  "11": ["さいたま市", "川口市", "所沢市"],
  "27": ["大阪市", "堺市", "東大阪市"],
  "28": ["神戸市", "姫路市", "西宮市"],
  "26": ["京都市", "宇治市"],
  "23": ["名古屋市", "豊田市", "岡崎市"],
};

// ==================== メイン ====================
async function main() {
  console.log("🌱 Seeding...");

  // 1. カテゴリグループ
  for (const g of groups) {
    await prisma.categoryGroup.upsert({
      where: { id: g.id },
      create: g,
      update: g,
    });
  }
  console.log(`✓ CategoryGroup: ${groups.length}`);

  // 2. カテゴリ
  for (const [i, c] of categories.entries()) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      create: { ...c, sortOrder: i },
      update: { ...c, sortOrder: i },
    });
  }
  console.log(`✓ Category: ${categories.length}`);

  // 3. 都道府県
  for (const p of prefectures) {
    await prisma.prefecture.upsert({
      where: { id: p.id },
      create: p,
      update: p,
    });
  }
  console.log(`✓ Prefecture: ${prefectures.length}`);

  // 4. 市区町村
  let cityCount = 0;
  for (const pref of prefectures) {
    for (const cityName of cities[pref.id] || []) {
      await prisma.city.upsert({
        where: { prefectureId_name: { prefectureId: pref.id, name: cityName } },
        create: { prefectureId: pref.id, name: cityName },
        update: {},
      });
      cityCount++;
    }
  }
  console.log(`✓ City: ${cityCount}`);

  // 5. ユーザー
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    create: {
      email: "admin@example.com",
      name: "管理者",
      role: "ADMIN",
    },
    update: {},
  });

  const vendorData = [
    { email: "vendor1@example.com", name: "田中太郎", companyName: "○○クリーニング" },
    { email: "vendor2@example.com", name: "鈴木一郎", companyName: "△△清掃サービス" },
    { email: "vendor3@example.com", name: "佐藤健太", companyName: "水道の松本" },
    { email: "vendor4@example.com", name: "山田花子", companyName: "スッキリ清掃" },
    { email: "vendor5@example.com", name: "伊藤良太", companyName: "快適工房" },
  ];
  const vendors = [];
  for (const v of vendorData) {
    const vendor = await prisma.user.upsert({
      where: { email: v.email },
      create: { ...v, role: "VENDOR", phone: "090-0000-0000" },
      update: {},
    });
    vendors.push(vendor);
  }
  console.log(`✓ User: 1 admin + ${vendors.length} vendors`);

  // 6. サンプル案件
  const getCat = async (slug: string) => {
    const c = await prisma.category.findUnique({ where: { slug } });
    if (!c) throw new Error(`Category not found: ${slug}`);
    return c;
  };
  const getCity = async (prefId: string, name: string) => {
    const c = await prisma.city.findUnique({
      where: { prefectureId_name: { prefectureId: prefId, name } },
    });
    if (!c) throw new Error(`City not found: ${prefId} ${name}`);
    return c;
  };

  const projects = [
    {
      title: "エアコンクリーニング 壁掛け3台（急募）",
      categorySlug: "aircon-cleaning",
      prefId: "13",
      cityName: "港区",
      budgetMin: 20000,
      budgetMax: 25000,
      tags: ["急募", "土日対応可"],
      desc: "港区内の個人宅にて、壁掛けエアコン3台の分解洗浄をお願いします。高圧洗浄機をお持ちの方希望。現地調査なしで対応可能な方を優先します。",
    },
    {
      title: "キッチン水栓交換（現地調査あり）",
      categorySlug: "faucet-replacement",
      prefId: "13",
      cityName: "世田谷区",
      budgetMin: 15000,
      budgetMax: 18000,
      tags: ["高単価"],
      desc: "シングルレバー水栓への交換。既存設備の撤去込みでお願いします。",
    },
    {
      title: "店舗用エアコン3台取り付け工事",
      categorySlug: "aircon-install",
      prefId: "14",
      cityName: "横浜市",
      budgetMin: 80000,
      budgetMax: 120000,
      tags: ["高単価", "長期"],
      desc: "新規オープン店舗へのエアコン設置。配管工事含む。業務用の実績がある方希望。",
    },
    {
      title: "ハウスクリーニング（引越し前）",
      categorySlug: "house-cleaning",
      prefId: "13",
      cityName: "新宿区",
      budgetMin: 40000,
      budgetMax: 60000,
      tags: ["急募"],
      desc: "3LDK 空室クリーニング。引き渡し前のため丁寧な作業を希望します。",
    },
    {
      title: "庭木の剪定（松・もみじ 計5本）",
      categorySlug: "tree-trimming",
      prefId: "13",
      cityName: "世田谷区",
      budgetMin: 25000,
      budgetMax: 35000,
      tags: ["土日対応可"],
      desc: "個人宅の庭木剪定。高所作業あり。剪定後の枝処分込みで対応可能な方。",
    },
    {
      title: "給湯器交換（ガス給湯器20号）",
      categorySlug: "water-heater",
      prefId: "14",
      cityName: "川崎市",
      budgetMin: 150000,
      budgetMax: 200000,
      tags: ["高単価", "急募"],
      desc: "既設給湯器の故障による緊急交換。機器込みで見積もりください。",
    },
    {
      title: "不用品回収（家具・家電 軽トラ1台分）",
      categorySlug: "disposal",
      prefId: "11",
      cityName: "さいたま市",
      budgetMin: 20000,
      budgetMax: 30000,
      tags: [],
      desc: "冷蔵庫・ベッド・ソファ・衣類ケース等。2階からの運び出しあり。",
    },
    {
      title: "鍵交換（玄関ディンプルキー）",
      categorySlug: "locksmith",
      prefId: "13",
      cityName: "渋谷区",
      budgetMin: 18000,
      budgetMax: 25000,
      tags: ["急募"],
      desc: "マンション玄関錠の交換。防犯性の高いディンプルキー希望。",
    },
    {
      title: "外壁塗装（2階建て個人宅）",
      categorySlug: "exterior-painting",
      prefId: "12",
      cityName: "船橋市",
      budgetMin: 800000,
      budgetMax: 1200000,
      tags: ["高単価", "長期"],
      desc: "築15年の個人宅外壁塗装。足場設置含む。高耐久シリコン塗料希望。",
    },
    {
      title: "洗濯機設置（ドラム式）",
      categorySlug: "washer-install",
      prefId: "14",
      cityName: "横浜市",
      budgetMin: 8000,
      budgetMax: 12000,
      tags: [],
      desc: "新品ドラム式洗濯機の設置。既存機の取り外し・処分も希望。",
    },
  ];

  let projectCount = 0;
  for (const p of projects) {
    const cat = await getCat(p.categorySlug);
    const city = await getCity(p.prefId, p.cityName);
    await prisma.project.create({
      data: {
        title: p.title,
        description: p.desc,
        categoryId: cat.id,
        cityId: city.id,
        budgetMin: p.budgetMin,
        budgetMax: p.budgetMax,
        tags: p.tags,
        status: "PUBLISHED",
        publishedAt: new Date(),
        deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        workDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
        createdById: admin.id,
      },
    });
    projectCount++;
  }
  console.log(`✓ Project: ${projectCount}`);

  // 7. サンプル応募
  const firstProject = await prisma.project.findFirst({ orderBy: { createdAt: "asc" } });
  if (firstProject) {
    await prisma.application.create({
      data: {
        projectId: firstProject.id,
        vendorId: vendors[0].id,
        proposal: "エアコン清掃歴5年、年間200件以上の実績があります。高圧洗浄機完備。",
        proposedPrice: 22000,
        status: "APPLIED",
      },
    });
    await prisma.application.create({
      data: {
        projectId: firstProject.id,
        vendorId: vendors[1].id,
        proposal: "高圧洗浄機完備、当日対応可能です。実績写真を多数お送りできます。",
        proposedPrice: 21000,
        status: "APPLIED",
      },
    });
    console.log(`✓ Application: 2`);
  }

  console.log("\n🎉 Seed completed!");
  console.log(`\nDemo accounts:`);
  console.log(`  Admin:  admin@example.com`);
  console.log(`  Vendor: vendor1@example.com (田中太郎 / ○○クリーニング)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
