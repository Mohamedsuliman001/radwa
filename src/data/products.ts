import { MEDIA } from '../config/media';

export interface Product {
    id: string;
    nameAr: string;
    nameEn: string;
    descriptionAr: string;
    descriptionEn: string;
    price: number;
    gender: 'men' | 'women' | 'unisex';
    category: string;
    scentType: string;
    rating: number;
    isBestSeller: boolean;
    isNew: boolean;
    image: string;
    imageFormat?: string;
    video?: string;
    audio?: string;
    audioFormat?: string;
    notes: {
        topEn: string;
        middleEn: string;
        baseEn: string;
        topAr: string;
        middleAr: string;
        baseAr: string;
    };
}

export const products: Product[] = [
    {
        id: "p1",
        nameAr: "سترونجر ويذ يو (امبوريو ارماني)",
        nameEn: "Stronger With You (Emporio Armani)",
        descriptionAr: "عطر شرقي فاخر يجمع بين الأصالة والحداثة، بنفحات العود النادرة.",
        descriptionEn: "A luxurious oriental perfume combining tradition and modernity with rare oud notes.",
        price: 250,
        gender: "men",
        category: "oriental",
        scentType: "woody",
        rating: 4.9,
        isBestSeller: true,
        isNew: false,
        image: MEDIA.images.jpg,
        imageFormat: "jpg",
        video: "",
        audio: MEDIA.audio.mp3,
        audioFormat: "mp3",
        notes: {
            topEn: "Saffron, Cardamom", middleEn: "Rose, Leather", baseEn: "Oud, Amber",
            topAr: "زعفران، هيل", middleAr: "ورد، جلد", baseAr: "عود، عنبر"
        }
    },
    {
        id: "p2",
        nameAr: "بوس بوتلد نايت (هيوغو بوس)",
        nameEn: "Boss Bottled Night (Hugo Boss)",
        descriptionAr: "مزيج ساحر من الورود الدمشقية والمسك، لعطر يليق بالمرأة العصرية.",
        descriptionEn: "A charming blend of Damask roses and musk, a fragrance for the modern woman.",
        price: 180,
        gender: "men",
        category: "french",
        scentType: "floral",
        rating: 4.7,
        isBestSeller: false,
        isNew: true,
        image: MEDIA.images.png,
        imageFormat: "png",
        video: "",
        audio: MEDIA.audio.wav,
        audioFormat: "wav",
        notes: {
            topEn: "Bergamot, Lychee", middleEn: "Damask Rose, Peony", baseEn: "White Musk, Vanilla",
            topAr: "برغموت، ليتشي", middleAr: "ورد دمشقي، فاوانيا", baseAr: "مسك أبيض، فانيليا"
        }
    },
    {
        id: "p3",
        nameAr: "إيفوريا من (كالفن كلاين)",
        nameEn: "Euphoria Men (Calvin Klein)",
        descriptionAr: "دفء العنبر مع لمسات من الفانيليا الدافئة، عطر يناسب الجميع.",
        descriptionEn: "The warmth of amber with touches of warm vanilla, a fragrance suitable for everyone.",
        price: 210,
        gender: "men",
        category: "oriental",
        scentType: "vanilla",
        rating: 4.8,
        isBestSeller: true,
        isNew: false,
        image: MEDIA.images.gif,
        imageFormat: "gif",
        video: "",
        audio: MEDIA.audio.ogg,
        audioFormat: "ogg",
        notes: {
            topEn: "Pink Pepper", middleEn: "Amber, Cinnamon", baseEn: "Vanilla, Patchouli",
            topAr: "فلفل وردي", middleAr: "عنبر، قرفة", baseAr: "فانيليا، باتشولي"
        }
    },
    {
        id: "p4",
        nameAr: "ناين بي ام (أفنان)",
        nameEn: "9pm (Afnan)",
        descriptionAr: "انتعاش الحمضيات في زجاجة، لبداية يوم مليئة بالطاقة والحيوية.",
        descriptionEn: "Citrus freshness in a bottle, for an energetic start to your day.",
        price: 150,
        gender: "men",
        category: "french",
        scentType: "citrus",
        rating: 4.5,
        isBestSeller: false,
        isNew: true,
        image: MEDIA.images.svg,
        imageFormat: "svg",
        video: "",
        audio: MEDIA.audio.m4a,
        audioFormat: "m4a",
        notes: {
            topEn: "Lemon, Mandarin", middleEn: "Grapefruit, Mint", baseEn: "Cedarwood",
            topAr: "ليمون، يوسفي", middleAr: "جريب فروت، نعناع", baseAr: "خشب الأرز"
        }
    },
    {
        id: "p5",
        nameAr: "زارا فايبرانت ليذر",
        nameEn: "ZARA Vibrant Leather",
        descriptionAr: "عطر جلدي خشبي عصري مفعم بالحيوية.",
        descriptionEn: "A modern, vibrant woody leather fragrance.",
        price: 190,
        gender: "men",
        category: "french",
        scentType: "woody",
        rating: 4.6,
        isBestSeller: false,
        isNew: true,
        image: MEDIA.images.zaraVibrantLeather,
        video: "",
        audio: MEDIA.audio.zaraVibrantLeather,
        notes: {
            topEn: "Bergamot", middleEn: "Bamboo", baseEn: "Leather",
            topAr: "برغموت", middleAr: "خيزران", baseAr: "جلد"
        }
    },
    {
        id: "p6",
        nameAr: "شانيل كوكو مدموزيل",
        nameEn: "Chanel Coco Mademoiselle",
        descriptionAr: "عطر أنثوي جذاب بتركيبة عصرية من الزهور.",
        descriptionEn: "An attractive feminine fragrance with a modern floral composition.",
        price: 220,
        gender: "women",
        category: "french",
        scentType: "floral",
        rating: 4.8,
        isBestSeller: true,
        isNew: false,
        image: MEDIA.images.cocoChanel,
        video: "",
        audio: MEDIA.audio.cocoChanel,
        notes: {
            topEn: "Orange, Bergamot", middleEn: "Rose, Jasmine", baseEn: "Patchouli",
            topAr: "برتقال، برغموت", middleAr: "ورد، ياسمين", baseAr: "باتشولي"
        }
    },
    {
        id: "p7",
        nameAr: "بلو دي شانيل بارفوم",
        nameEn: "Bleu de Chanel Parfum",
        descriptionAr: "عطر رجالي راقي يجمع بين الأخشاب القوية والحمضيات المنعشة.",
        descriptionEn: "A refined masculine fragrance combining strong woods and fresh citrus.",
        price: 240,
        gender: "men",
        category: "french",
        scentType: "woody",
        rating: 4.7,
        isBestSeller: false,
        isNew: false,
        image: MEDIA.images.bleuDeChanel,
        video: "",
        audio: MEDIA.audio.bleuDeChanel,
        notes: {
            topEn: "Lemon Zest", middleEn: "Lavender", baseEn: "Sandalwood, Cedar",
            topAr: "قشر الليمون", middleAr: "لافندر", baseAr: "خشب الصندل، أرز"
        }
    },
    {
        id: "p8",
        nameAr: "فالنتينو أومو بورن إن روما",
        nameEn: "Valentino Uomo Born in Roma",
        descriptionAr: "عطر مستوحى من روما يجمع بين الخشب والتوابل.",
        descriptionEn: "A Rome-inspired fragrance combining wood and spices.",
        price: 175,
        gender: "men",
        category: "french",
        scentType: "woody",
        rating: 4.9,
        isBestSeller: true,
        isNew: true,
        image: MEDIA.images.valentinoUomo,
        video: "",
        audio: MEDIA.audio.valentinoUomo,
        notes: {
            topEn: "Salt, Violet", middleEn: "Sage", baseEn: "Vetiver, Woods",
            topAr: "ملح، بنفسج", middleAr: "مريمية", baseAr: "نجيل الهند، أخشاب"
        }
    }
];
