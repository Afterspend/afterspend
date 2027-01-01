export type RegionId = "IN" | "US" | "GB" | "EU" | "JP" | "CA" | "AU" | "SG" | "AE" | "BR" | "KLINGON" | "GALACTIC" | "HOGWARTS";
export type Region = { id: RegionId; name: string; currency: string; locale: string; symbol: string; novelty?: boolean; unit?: string };
export const regions: Region[] = [
  { id: "IN", name: "India", currency: "INR", locale: "en-IN", symbol: "₹" },
  { id: "US", name: "United States", currency: "USD", locale: "en-US", symbol: "$" },
  { id: "GB", name: "United Kingdom", currency: "GBP", locale: "en-GB", symbol: "£" },
  { id: "EU", name: "Europe", currency: "EUR", locale: "en-IE", symbol: "€" },
  { id: "JP", name: "Japan", currency: "JPY", locale: "ja-JP", symbol: "¥" },
  { id: "CA", name: "Canada", currency: "CAD", locale: "en-CA", symbol: "CA$" },
  { id: "AU", name: "Australia", currency: "AUD", locale: "en-AU", symbol: "A$" },
  { id: "SG", name: "Singapore", currency: "SGD", locale: "en-SG", symbol: "S$" },
  { id: "AE", name: "UAE", currency: "AED", locale: "en-AE", symbol: "AED " },
  { id: "BR", name: "Brazil", currency: "BRL", locale: "pt-BR", symbol: "R$" },
  { id: "KLINGON", name: "Klingon Empire · Fictional", currency: "DSK", locale: "en-US", symbol: "Darsek ", novelty: true, unit: "Darsek / Credits" },
  { id: "GALACTIC", name: "Galactic Standard · Fictional", currency: "CRD", locale: "en-US", symbol: "₲", novelty: true, unit: "Credits" },
  { id: "HOGWARTS", name: "Wizarding World · Fictional", currency: "WZD", locale: "en-US", symbol: "", novelty: true, unit: "Knuts / Sickles / Galleons" },
];
export type DemoEntry = [string, number, string, string];
export const regionSamples: Record<RegionId, DemoEntry[]> = {
  IN: [["Swiggy Order · Indiranagar", 320, "Food", "12:42 PM"], ["Uber Ride · Airport", 684, "Transport", "11:18 AM"], ["BESCOM Electricity", 1450, "Bills", "Yesterday"], ["Swiggy Instamart · Groceries", 890, "Shopping", "Yesterday"], ["Third Wave Coffee", 285, "Food", "Yesterday"], ["Metro Card Recharge", 500, "Transport", "Yesterday"], ["PVR Cinemas · Orion Mall", 640, "Entertainment", "Jun 12"], ["Myntra · Everyday sneakers", 2199, "Shopping", "Jun 12"], ["Zomato · Dinner", 475, "Food", "Jun 11"], ["Jio Fiber Broadband", 999, "Bills", "Jun 11"], ["Rapido Auto · Koramangala", 148, "Transport", "Jun 10"], ["Netflix Subscription", 649, "Entertainment", "Jun 10"]],
  US: [["Trader Joe’s groceries", 42.8, "Shopping", "Today"], ["Blue Bottle Coffee", 8.5, "Food", "Today"], ["Lyft · Downtown", 18.25, "Transport", "Yesterday"], ["Con Edison electric", 74.6, "Bills", "Yesterday"], ["AMC movie tickets", 31, "Entertainment", "Jun 12"]],
  GB: [["Tesco groceries", 36.4, "Shopping", "Today"], ["Pret A Manger", 9.8, "Food", "Today"], ["TfL contactless", 7.2, "Transport", "Yesterday"], ["Thames Water", 28, "Bills", "Yesterday"], ["Odeon cinema", 24, "Entertainment", "Jun 12"]],
  EU: [["Carrefour market", 29.9, "Shopping", "Today"], ["Café Central", 12.5, "Food", "Today"], ["DB Bahn ticket", 41, "Transport", "Yesterday"], ["EDF Energie", 63, "Bills", "Yesterday"], ["Pathé cinema", 22, "Entertainment", "Jun 12"]],
  JP: [["7-Eleven groceries", 1280, "Shopping", "Today"], ["Blue Bottle Tokyo", 620, "Food", "Today"], ["Tokyo Metro", 240, "Transport", "Yesterday"], ["Tokyo Gas", 3900, "Bills", "Yesterday"], ["Toho Cinemas", 1900, "Entertainment", "Jun 12"]],
  CA: [["Loblaws groceries", 54.2, "Shopping", "Today"], ["Tim Hortons", 6.75, "Food", "Today"], ["TTC fare", 3.3, "Transport", "Yesterday"], ["Hydro One", 88, "Bills", "Yesterday"], ["Cineplex tickets", 29, "Entertainment", "Jun 12"]],
  AU: [["Woolworths groceries", 63.4, "Shopping", "Today"], ["Campos Coffee", 7.8, "Food", "Today"], ["Opal trip", 5.2, "Transport", "Yesterday"], ["AGL Energy", 92, "Bills", "Yesterday"], ["Hoyts cinema", 27, "Entertainment", "Jun 12"]],
  SG: [["FairPrice groceries", 38.5, "Shopping", "Today"], ["Toast Box", 6.4, "Food", "Today"], ["MRT SimplyGo", 2.2, "Transport", "Yesterday"], ["SP Group utilities", 76, "Bills", "Yesterday"], ["Golden Village", 24, "Entertainment", "Jun 12"]],
  AE: [["Carrefour Dubai", 86, "Shopping", "Today"], ["Arabica Dubai", 24, "Food", "Today"], ["RTA Metro Nol", 5, "Transport", "Yesterday"], ["DEWA utilities", 210, "Bills", "Yesterday"], ["VOX Cinemas", 48, "Entertainment", "Jun 12"]],
  BR: [["Pão de Açúcar", 72.5, "Shopping", "Today"], ["Café do Ponto", 14.9, "Food", "Today"], ["Metrô São Paulo", 5.2, "Transport", "Yesterday"], ["Enel Energia", 118, "Bills", "Yesterday"], ["Cinemark", 32, "Entertainment", "Jun 12"]],
  KLINGON: [["Bloodwine ration · Qo'noS", 8, "Food", "Today"], ["Bird-of-Prey fuel levy", 120, "Transport", "Today"], ["Bat'leth repair", 45, "Shopping", "Yesterday"]],
  GALACTIC: [["Fuel cells · Outpost 7", 35, "Transport", "Today"], ["Ration pack · Europa Station", 12, "Food", "Today"], ["Holovid rental", 9, "Entertainment", "Yesterday"]],
  HOGWARTS: [["Cauldron Cakes · Honeydukes", 18, "Food", "Today"], ["Quill & parchment", 7, "Shopping", "Today"], ["Hogsmeade carriage", 11, "Transport", "Yesterday"]],
};
export const regionRules: Record<RegionId, [string, string][]> = {
  IN: [["swiggy instamart", "Shopping"], ["swiggy", "Food"], ["zomato", "Food"], ["uber", "Transport"], ["metro", "Transport"], ["bescom", "Bills"], ["netflix", "Entertainment"]],
  US: [["trader joe", "Shopping"], ["blue bottle", "Food"], ["lyft", "Transport"], ["con edison", "Bills"], ["amc", "Entertainment"]],
  GB: [["tesco", "Shopping"], ["pret", "Food"], ["tfl", "Transport"], ["thames water", "Bills"], ["odeon", "Entertainment"]],
  EU: [["carrefour", "Shopping"], ["café", "Food"], ["bahn", "Transport"], ["edf", "Bills"], ["pathé", "Entertainment"]],
  JP: [["7-eleven", "Shopping"], ["blue bottle", "Food"], ["metro", "Transport"], ["tokyo gas", "Bills"], ["toho", "Entertainment"]],
  CA: [["loblaws", "Shopping"], ["tim hortons", "Food"], ["ttc", "Transport"], ["hydro one", "Bills"], ["cineplex", "Entertainment"]],
  AU: [["woolworths", "Shopping"], ["campos", "Food"], ["opal", "Transport"], ["agl", "Bills"], ["hoyts", "Entertainment"]],
  SG: [["fairprice", "Shopping"], ["toast box", "Food"], ["mrt", "Transport"], ["sp group", "Bills"], ["golden village", "Entertainment"]],
  AE: [["carrefour", "Shopping"], ["arabica", "Food"], ["rta", "Transport"], ["dewa", "Bills"], ["vox", "Entertainment"]],
  BR: [["pão de açúcar", "Shopping"], ["café do ponto", "Food"], ["metrô", "Transport"], ["enel", "Bills"], ["cinemark", "Entertainment"]],
  KLINGON: [["bloodwine", "Food"], ["bird-of-prey", "Transport"], ["bat'leth", "Shopping"]],
  GALACTIC: [["fuel cells", "Transport"], ["ration", "Food"], ["holovid", "Entertainment"]],
  HOGWARTS: [["cakes", "Food"], ["parchment", "Shopping"], ["hogsmeade", "Transport"]],
};
export function formatRegionAmount(amount: number, region: Region) {
  if (region.id === "HOGWARTS") return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(amount)} Knuts`;
  if (region.novelty) return `${region.symbol}${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(amount)} ${region.id === "KLINGON" ? "Darsek" : "Credits"}`;
  try {
    const formatted = new Intl.NumberFormat(region.locale, { style: "currency", currency: region.currency, maximumFractionDigits: region.currency === "JPY" ? 0 : 2 }).format(amount);
    if (["CA", "AU", "SG", "AE"].includes(region.id)) return `${region.symbol}${new Intl.NumberFormat(region.locale, { maximumFractionDigits: region.currency === "JPY" ? 0 : 2 }).format(amount)}`;
    return formatted;
  } catch {
    return `${region.symbol}${new Intl.NumberFormat(region.locale, { maximumFractionDigits: 2 }).format(amount)}`;
  }
}
export function getRegion(id: string) { return regions.find(region => region.id === id) ?? regions[0]; }
export function getRegionRules(id: RegionId): [string, string][] { return regionRules[id]; }
export function getRegionSamples(id: RegionId): DemoEntry[] { return regionSamples[id]; }
export const fictionalHelperTone: Record<string, string> = { KLINGON: "Qapla'! Your ledger is honorable.", GALACTIC: "Captain’s log: here are the numbers from your local ledger.", HOGWARTS: "By quill and coin, here is your ledger." };
