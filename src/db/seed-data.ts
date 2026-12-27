export interface HealthRecord {
  id: string;
  recordType: "vaccine" | "deworming" | "certificate" | "checkup";
  titleEs: string;
  titleEn: string;
  date: string;
  vetName: string;
  notes?: string;
}

export interface PetItem {
  id: string;
  code: string;
  microchip: string;
  name: string;
  species: "dog" | "cat" | "fish" | "bird" | "small";
  breed: string;
  birthDate: string;
  sex: "male" | "female";
  priceCents: number;
  status: "available" | "reserved" | "delivered";
  vaccinated: boolean;
  dewormed: boolean;
  sterilized: boolean;
  vetApproved: boolean;
  descriptionEs: string;
  descriptionEn: string;
  imageUrl: string;
  healthRecords: HealthRecord[];
}

export interface ProductVariant {
  id: string;
  sku: string;
  labelEs: string;
  labelEn: string;
  priceCents: number;
  stock: number;
  minStock: number;
  batchCode?: string;
  expiresAt?: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  nameEs: string;
  nameEn: string;
  descriptionEs: string;
  descriptionEn: string;
  species: "dog" | "cat" | "fish" | "bird" | "small" | "all";
  category: "food" | "snacks" | "accessories" | "hygiene" | "kits";
  isBulk: boolean;
  isKit: boolean;
  lifeStage: "puppy" | "adult" | "senior" | "all";
  imageUrl: string;
  variants: ProductVariant[];
}

export interface CouponItem {
  code: string;
  discountPercent?: number;
  discountCents?: number;
  minSubtotalCents: number;
  active: boolean;
}

export const INITIAL_PETS: PetItem[] = [
  {
    id: "pet-luna-01",
    code: "HV-DOG-001",
    microchip: "900118001234501",
    name: "Luna",
    species: "dog",
    breed: "Golden Retriever",
    birthDate: "2026-09-10",
    sex: "female",
    priceCents: 1850000,
    status: "available",
    vaccinated: true,
    dewormed: true,
    sterilized: false,
    vetApproved: true,
    descriptionEs:
      "Cachorra sociable y juguetona, criada en ambiente familiar. Entrega únicamente presencial con carnet sanitario al día.",
    descriptionEn:
      "Sociable and playful puppy raised in a family environment. In-store pickup only with up-to-date health card.",
    imageUrl:
      "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&fit=crop&w=900&q=80",
    healthRecords: [
      {
        id: "hr-1",
        recordType: "vaccine",
        titleEs: "Vacuna Séxtuple (1ra dosis)",
        titleEn: "6-in-1 Vaccine (1st dose)",
        date: "2026-11-05",
        vetName: "Dra. Camila Rojas",
        notes: "Excelente respuesta inmunológica.",
      },
      {
        id: "hr-2",
        recordType: "deworming",
        titleEs: "Desparasitación interna y externa",
        titleEn: "Internal & external deworming",
        date: "2026-11-20",
        vetName: "Dra. Camila Rojas",
      },
      {
        id: "hr-3",
        recordType: "certificate",
        titleEs: "Certificado veterinario de bienestar",
        titleEn: "Veterinary wellness certificate",
        date: "2026-12-10",
        vetName: "Dr. Mateo Salazar",
        notes: "Apta para entrega responsable.",
      },
    ],
  },
  {
    id: "pet-milo-02",
    code: "HV-CAT-002",
    microchip: "900118001234502",
    name: "Milo",
    species: "cat",
    breed: "British Shorthair",
    birthDate: "2026-08-22",
    sex: "male",
    priceCents: 1450000,
    status: "available",
    vaccinated: true,
    dewormed: true,
    sterilized: true,
    vetApproved: true,
    descriptionEs:
      "Gatito tranquilo, acostumbrado al arenero y a la convivencia en interiores. Ideal para apartamentos.",
    descriptionEn:
      "Calm kitten, litter-trained and accustomed to indoor living. Ideal for apartments.",
    imageUrl:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
    healthRecords: [
      {
        id: "hr-4",
        recordType: "vaccine",
        titleEs: "Triple Felina (Refuerzo)",
        titleEn: "FVRCP Vaccine (Booster)",
        date: "2026-11-12",
        vetName: "Dr. Mateo Salazar",
      },
      {
        id: "hr-5",
        recordType: "certificate",
        titleEs: "Certificado veterinario y prueba FeLV/FIV negativa",
        titleEn: "Veterinary certificate & negative FeLV/FIV test",
        date: "2026-12-08",
        vetName: "Dra. Camila Rojas",
      },
    ],
  },
  {
    id: "pet-kiwi-03",
    code: "HV-BRD-003",
    microchip: "900118001234503",
    name: "Kiwi",
    species: "bird",
    breed: "Agapornis Roseicollis",
    birthDate: "2026-07-15",
    sex: "male",
    priceCents: 380000,
    status: "available",
    vaccinated: true,
    dewormed: true,
    sterilized: false,
    vetApproved: true,
    descriptionEs:
      "Ave colorida, sana y muy curiosa. Se entrega con guía básica de alimentación y bienestar.",
    descriptionEn:
      "Colorful, healthy, and curious bird. Delivered with a basic nutrition and welfare guide.",
    imageUrl:
      "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=900&q=80",
    healthRecords: [
      {
        id: "hr-6",
        recordType: "checkup",
        titleEs: "Control plumaje y peso",
        titleEn: "Plumage & weight checkup",
        date: "2026-12-05",
        vetName: "Dr. Mateo Salazar",
      },
    ],
  },
  {
    id: "pet-nube-04",
    code: "HV-SML-004",
    microchip: "900118001234504",
    name: "Nube",
    species: "small",
    breed: "Conejo Holland Lop",
    birthDate: "2026-09-01",
    sex: "female",
    priceCents: 490000,
    status: "reserved",
    vaccinated: true,
    dewormed: true,
    sterilized: false,
    vetApproved: true,
    descriptionEs:
      "Coneja enana dócil y cariñosa. Actualmente reservada pendiente de retiro presencial.",
    descriptionEn:
      "Gentle and affectionate dwarf rabbit. Currently reserved pending in-store pickup.",
    imageUrl:
      "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=900&q=80",
    healthRecords: [
      {
        id: "hr-7",
        recordType: "deworming",
        titleEs: "Desparasitación preventiva",
        titleEn: "Preventive deworming",
        date: "2026-12-01",
        vetName: "Dra. Camila Rojas",
      },
    ],
  },
  {
    id: "pet-coral-05",
    code: "HV-FSH-005",
    microchip: "900118001234505",
    name: "Coral",
    species: "fish",
    breed: "Betta Halfmoon",
    birthDate: "2026-06-12",
    sex: "male",
    priceCents: 95000,
    status: "available",
    vaccinated: false,
    dewormed: false,
    sterilized: false,
    vetApproved: true,
    descriptionEs:
      "Pez Betta de aletas largas y color vibrante, cuarentenado y listo para acuario plantado de al menos 20 L.",
    descriptionEn:
      "Vibrant long-fin Betta fish, quarantined and ready for a planted tank of at least 20 L.",
    imageUrl:
      "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=900&q=80",
    healthRecords: [
      {
        id: "hr-8",
        recordType: "checkup",
        titleEs: "Cuarentena y calidad de agua verificada",
        titleEn: "Quarantine & water quality verified",
        date: "2026-12-12",
        vetName: "Equipo Acuariofilia",
      },
    ],
  },
  {
    id: "pet-bruno-06",
    code: "HV-DOG-006",
    microchip: "900118001234506",
    name: "Bruno",
    species: "dog",
    breed: "Beagle",
    birthDate: "2026-08-30",
    sex: "male",
    priceCents: 1350000,
    status: "available",
    vaccinated: true,
    dewormed: true,
    sterilized: false,
    vetApproved: true,
    descriptionEs:
      "Energético, afectuoso y perfecto para familias activas. Incluye primera consulta de seguimiento.",
    descriptionEn:
      "Energetic, affectionate, and great for active families. Includes first follow-up checkup.",
    imageUrl:
      "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=900&q=80",
    healthRecords: [
      {
        id: "hr-9",
        recordType: "vaccine",
        titleEs: "Vacuna Séxtuple + Parvovirus",
        titleEn: "6-in-1 + Parvovirus Vaccine",
        date: "2026-11-18",
        vetName: "Dra. Camila Rojas",
      },
    ],
  },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "prod-food-dog-01",
    slug: "alimento-natural-perro-pollo",
    nameEs: "Alimento Super Premium Perro (Pollo y Arroz)",
    nameEn: "Super Premium Dog Food (Chicken & Rice)",
    descriptionEs:
      "Fórmula balanceada sin colorantes artificiales, rica en Omega 3 y prebióticos para una digestión saludable.",
    descriptionEn:
      "Balanced formula free of artificial colors, rich in Omega 3 and prebiotics for healthy digestion.",
    species: "dog",
    category: "food",
    isBulk: false,
    isKit: false,
    lifeStage: "adult",
    imageUrl:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=80",
    variants: [
      {
        id: "var-fd-1",
        sku: "HV-FD-2KG",
        labelEs: "Bolsa 2 kg",
        labelEn: "2 kg Bag",
        priceCents: 68000,
        stock: 24,
        minStock: 6,
        batchCode: "L2612A",
        expiresAt: "2027-08-15",
      },
      {
        id: "var-fd-2",
        sku: "HV-FD-7KG",
        labelEs: "Bolsa 7 kg",
        labelEn: "7 kg Bag",
        priceCents: 185000,
        stock: 11,
        minStock: 5,
        batchCode: "L2612B",
        expiresAt: "2027-08-15",
      },
      {
        id: "var-fd-3",
        sku: "HV-FD-15KG",
        labelEs: "Saco 15 kg",
        labelEn: "15 kg Sack",
        priceCents: 349000,
        stock: 4,
        minStock: 5,
        batchCode: "L2612C",
        expiresAt: "2027-09-01",
      },
    ],
  },
  {
    id: "prod-bulk-cat-02",
    slug: "alimento-granel-gato-salmon",
    nameEs: "Alimento a Granel Gato (Salmón Fresco)",
    nameEn: "Bulk Cat Food (Fresh Salmon)",
    descriptionEs:
      "Venta fraccionada por kilogramo con cálculo exacto. Ideal para probar tolerancia o comprar la porción justa.",
    descriptionEn:
      "Sold by weight per kilogram with exact calculation. Ideal to test tolerance or buy the right portion.",
    species: "cat",
    category: "food",
    isBulk: true,
    isKit: false,
    lifeStage: "all",
    imageUrl:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=80",
    variants: [
      {
        id: "var-fc-bulk",
        sku: "HV-FC-BULK",
        labelEs: "Por kilogramo (granel)",
        labelEn: "Per kilogram (bulk)",
        priceCents: 32000,
        stock: 48,
        minStock: 10,
        batchCode: "L2612G",
        expiresAt: "2027-06-30",
      },
    ],
  },
  {
    id: "prod-kit-puppy-03",
    slug: "kit-bienvenida-cachorro",
    nameEs: "Kit de Bienvenida Cachorro",
    nameEn: "Puppy Welcome Kit",
    descriptionEs:
      "Incluye comedero antideslizante, cama lavable, juguete mordedor, collar ajustable y guía de vacunación.",
    descriptionEn:
      "Includes non-slip bowl, washable bed, teething toy, adjustable collar, and vaccination guide.",
    species: "dog",
    category: "kits",
    isBulk: false,
    isKit: true,
    lifeStage: "puppy",
    imageUrl:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
    variants: [
      {
        id: "var-kit-s",
        sku: "HV-KIT-PUP-S",
        labelEs: "Talla S (Raza pequeña)",
        labelEn: "Size S (Small breed)",
        priceCents: 195000,
        stock: 9,
        minStock: 3,
      },
      {
        id: "var-kit-m",
        sku: "HV-KIT-PUP-M",
        labelEs: "Talla M/L (Mediana-Grande)",
        labelEn: "Size M/L (Medium-Large)",
        priceCents: 235000,
        stock: 6,
        minStock: 3,
      },
    ],
  },
  {
    id: "prod-litter-04",
    slug: "arena-aglomerante-ecologica",
    nameEs: "Arena Aglomerante Ecológica (Carbón Activado)",
    nameEn: "Eco Clumping Cat Litter (Activated Carbon)",
    descriptionEs:
      "Control superior de olores, 99% libre de polvo y biodegradable para el bienestar respiratorio de tu gato.",
    descriptionEn:
      "Superior odor control, 99% dust-free, and biodegradable for your cat's respiratory wellness.",
    species: "cat",
    category: "hygiene",
    isBulk: false,
    isKit: false,
    lifeStage: "all",
    imageUrl:
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=900&q=80",
    variants: [
      {
        id: "var-lit-1",
        sku: "HV-LIT-5KG",
        labelEs: "Bolsa 5 kg",
        labelEn: "5 kg Bag",
        priceCents: 42000,
        stock: 30,
        minStock: 8,
      },
      {
        id: "var-lit-2",
        sku: "HV-LIT-10KG",
        labelEs: "Bolsa 10 kg",
        labelEn: "10 kg Bag",
        priceCents: 78000,
        stock: 3,
        minStock: 6,
      },
    ],
  },
  {
    id: "prod-snacks-05",
    slug: "snacks-naturales-dentales",
    nameEs: "Snacks Naturales Dentales (Menta y Pollo)",
    nameEn: "Natural Dental Treats (Mint & Chicken)",
    descriptionEs:
      "Ayudan a reducir el sarro y refrescar el aliento mientras premian el buen comportamiento.",
    descriptionEn:
      "Help reduce tartar and freshen breath while rewarding good behavior.",
    species: "dog",
    category: "snacks",
    isBulk: false,
    isKit: false,
    lifeStage: "all",
    imageUrl:
      "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=900&q=80",
    variants: [
      {
        id: "var-snk-1",
        sku: "HV-SNK-250",
        labelEs: "Empaque 250 g",
        labelEn: "250 g Pack",
        priceCents: 26000,
        stock: 42,
        minStock: 10,
      },
    ],
  },
  {
    id: "prod-acc-06",
    slug: "arnes-ergonomico-reflectivo",
    nameEs: "Arnés Ergonómico Reflectivo Antitirones",
    nameEn: "Reflective Ergonomic No-Pull Harness",
    descriptionEs:
      "Acolchado transpirable con costuras reflectivas para paseos nocturnos seguros.",
    descriptionEn:
      "Breathable padding with reflective stitching for safe nighttime walks.",
    species: "dog",
    category: "accessories",
    isBulk: false,
    isKit: false,
    lifeStage: "all",
    imageUrl:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
    variants: [
      {
        id: "var-arn-m",
        sku: "HV-ARN-M",
        labelEs: "Talla M (Verde Menta)",
        labelEn: "Size M (Mint Green)",
        priceCents: 65000,
        stock: 15,
        minStock: 4,
      },
      {
        id: "var-arn-l",
        sku: "HV-ARN-L",
        labelEs: "Talla L (Ámbar)",
        labelEn: "Size L (Amber)",
        priceCents: 72000,
        stock: 12,
        minStock: 4,
      },
    ],
  },
];

export const INITIAL_COUPONS: CouponItem[] = [
  { code: "HUELLA10", discountPercent: 10, minSubtotalCents: 50000, active: true },
  { code: "BIENVENIDO20", discountCents: 20000, minSubtotalCents: 100000, active: true },
];
