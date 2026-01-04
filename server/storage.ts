import { type User, type InsertUser, type Product, type FAQItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getAllFAQs(): Promise<FAQItem[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private faqs: Map<string, FAQItem>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.faqs = new Map();
    this.initializeData();
  }

  private initializeData() {
    const sampleProducts: Product[] = [
      {
        id: "1",
        name: "Ultra Protect SPF 50+",
        brand: "La Roche-Posay",
        imageUrl: "",
        spf: "50+",
        type: "chemical",
        useCase: ["viso", "corpo"],
        priceRange: "€€",
        price: 24.90,
        pros: [
          "Alta protezione UVA/UVB",
          "Texture leggera non grassa",
          "Resistente all'acqua"
        ],
        cons: [
          "Contiene filtri chimici",
          "Prezzo medio-alto"
        ],
        badge: "best_quality",
        whyWeLikeIt: "Offre una protezione eccellente con una formula leggera che si assorbe rapidamente. Ideale per l'uso quotidiano grazie alla sua texture non appiccicosa.",
        whenNotSuitable: "Non raccomandato per chi preferisce filtri esclusivamente minerali o ha sensibilità ai filtri chimici.",
        keyIngredients: ["Mexoryl SX", "Mexoryl XL", "Tinosorb S"],
        warnings: "Evitare il contatto con gli occhi. Riapplicare ogni 2 ore.",
        sourceUrl: "https://example.com/source1",
        affiliateUrl: "https://example.com/buy1"
      },
      {
        id: "2",
        name: "Mineral Baby SPF 50",
        brand: "Avène",
        imageUrl: "",
        spf: "50",
        type: "mineral",
        useCase: ["bambini", "viso"],
        priceRange: "€€€",
        price: 32.50,
        pros: [
          "100% filtri minerali",
          "Adatto a pelli sensibili",
          "Formula bambini"
        ],
        cons: [
          "Lascia alone bianco",
          "Difficile da spalmare"
        ],
        badge: "sensitive_skin",
        whyWeLikeIt: "Formulazione delicata con soli filtri minerali, perfetta per la pelle delicata dei bambini e per chi ha intolleranze ai filtri chimici.",
        whenNotSuitable: "Se cercate una crema che non lasci residui bianchi o che si assorba rapidamente.",
        keyIngredients: ["Ossido di zinco", "Biossido di titanio", "Acqua termale Avène"],
        warnings: "Per uso esterno. Tenere fuori dalla portata dei bambini piccoli.",
        sourceUrl: "https://example.com/source2",
        affiliateUrl: "https://example.com/buy2"
      },
      {
        id: "3",
        name: "Sport Active SPF 50+",
        brand: "Eucerin",
        imageUrl: "",
        spf: "50+",
        type: "hybrid",
        useCase: ["sport", "corpo"],
        priceRange: "€€",
        price: 19.90,
        pros: [
          "Ultra resistente al sudore",
          "Non cola negli occhi",
          "Ottimo rapporto qualità-prezzo"
        ],
        cons: [
          "Texture più densa",
          "Profumo forte"
        ],
        whyWeLikeIt: "Ideale per attività sportive intense. Rimane stabile anche durante sudorazione intensa e non irrita gli occhi.",
        whenNotSuitable: "Non adatto a chi cerca una crema leggera per uso quotidiano in ufficio.",
        keyIngredients: ["Tinosorb S", "Uvinul A Plus", "Licochalcone A"],
        affiliateUrl: "https://example.com/buy3"
      },
      {
        id: "4",
        name: "Budget Sun SPF 30",
        brand: "Garnier",
        imageUrl: "",
        spf: "30",
        type: "chemical",
        useCase: ["corpo"],
        priceRange: "€",
        price: 8.90,
        pros: [
          "Prezzo accessibile",
          "Facile da trovare",
          "Grande formato"
        ],
        cons: [
          "SPF più basso",
          "Meno resistente all'acqua"
        ],
        badge: "best_price",
        whyWeLikeIt: "Ottima scelta economica per chi cerca una protezione base senza spendere troppo. Formato generoso per tutta la famiglia.",
        whenNotSuitable: "Non indicato per esposizioni prolungate o per chi ha la pelle molto chiara.",
        keyIngredients: ["Octinoxate", "Avobenzone", "Vitamina E"],
        affiliateUrl: "https://example.com/buy4"
      },
      {
        id: "5",
        name: "Face Fluid SPF 50",
        brand: "Bioderma",
        imageUrl: "",
        spf: "50",
        type: "chemical",
        useCase: ["viso"],
        priceRange: "€€",
        price: 21.90,
        pros: [
          "Specifico per il viso",
          "Non ostruisce i pori",
          "Finish opaco"
        ],
        cons: [
          "Solo 40ml",
          "Solo per il viso"
        ],
        whyWeLikeIt: "Formula specificamente sviluppata per il viso con finish opaco. Non causa comedoni ed è perfetto sotto il trucco.",
        whenNotSuitable: "Non adatto per il corpo a causa del formato ridotto. Non indicato per pelli molto secche.",
        keyIngredients: ["Tinosorb M", "Tinosorb S", "Vitamina E"],
        affiliateUrl: "https://example.com/buy5"
      },
      {
        id: "6",
        name: "Kids Play SPF 50+",
        brand: "Mustela",
        imageUrl: "",
        spf: "50+",
        type: "mineral",
        useCase: ["bambini", "corpo"],
        priceRange: "€€€",
        price: 28.50,
        pros: [
          "Formula per bambini",
          "Molto resistente all'acqua",
          "Senza profumo"
        ],
        cons: [
          "Prezzo alto",
          "Texture densa"
        ],
        whyWeLikeIt: "Protezione massima pensata per i più piccoli. Resistente all'acqua e alla sabbia, perfetta per lunghe giornate al mare.",
        whenNotSuitable: "Non necessaria per adulti senza esigenze particolari. Può risultare troppo densa per il viso.",
        keyIngredients: ["Ossido di zinco", "Biossido di titanio", "Perseose di avocado"],
        warnings: "Non applicare su ferite aperte. Evitare l'inalazione dello spray.",
        sourceUrl: "https://example.com/source6",
        affiliateUrl: "https://example.com/buy6"
      }
    ];

    const sampleFAQs: FAQItem[] = [
      {
        id: "faq1",
        question: "Meglio SPF 30 o SPF 50?",
        answer: "SPF 50 blocca circa il 98% dei raggi UVB, mentre SPF 30 ne blocca circa il 97%. La differenza sembra minima, ma per esposizioni prolungate o pelli chiare, SPF 50 offre una protezione significativamente migliore. In generale, consigliamo SPF 50 per il viso e le zone più esposte."
      },
      {
        id: "faq2",
        question: "Le creme minerali sono più sicure?",
        answer: "I filtri minerali (ossido di zinco e biossido di titanio) sono generalmente considerati più delicati e adatti a pelli sensibili. Non penetrano nella pelle ma creano una barriera fisica. Tuttavia, i moderni filtri chimici approvati in Europa sono considerati sicuri dalle autorità sanitarie. La scelta dipende dalle preferenze personali e dalla sensibilità cutanea."
      },
      {
        id: "faq3",
        question: "Posso usare la stessa crema per bambini e adulti?",
        answer: "Le creme per bambini sono formulate per essere più delicate, spesso con filtri minerali e senza profumo. Possono essere usate anche dagli adulti, ma potrebbero lasciare un alone bianco più visibile. Le creme per adulti non sono sempre adatte ai bambini, specialmente quelle con filtri chimici potenzialmente irritanti."
      },
      {
        id: "faq4",
        question: "Ogni quanto devo riapplicare la protezione solare?",
        answer: "Si consiglia di riapplicare la protezione solare ogni 2 ore, e immediatamente dopo aver nuotato, sudato o essersi asciugati con un asciugamano. Anche le creme 'resistenti all'acqua' perdono efficacia con il tempo e l'attività fisica."
      },
      {
        id: "faq5",
        question: "La crema solare scade?",
        answer: "Sì, le creme solari hanno una data di scadenza, solitamente 12-36 mesi dalla produzione. Dopo l'apertura, la maggior parte dura 12 mesi (indicato dal simbolo PAO). Usare creme scadute può significare una protezione ridotta o nulla."
      }
    ];

    sampleProducts.forEach(p => this.products.set(p.id, p));
    sampleFAQs.forEach(f => this.faqs.set(f.id, f));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getAllFAQs(): Promise<FAQItem[]> {
    return Array.from(this.faqs.values());
  }
}

export const storage = new MemStorage();
