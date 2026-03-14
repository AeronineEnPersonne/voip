export interface Country {
  code: string
  name: string
  dialCode: string
  flag: string
}

export interface CallRecord {
  id: string
  phoneNumber: string
  countryCode: string
  countryName: string
  duration: number // in seconds
  timestamp: Date
  status: "completed" | "missed" | "outgoing"
  favorite?: boolean
}

export interface Contact {
  id: string
  name: string
  phoneNumber: string
  countryCode: string
  favorite?: boolean
}

export const COUNTRIES: Country[] = [
  { code: "FR", name: "France", dialCode: "+33", flag: "🇫🇷" },
  { code: "US", name: "Etats-Unis", dialCode: "+1", flag: "🇺🇸" },
  { code: "GB", name: "Royaume-Uni", dialCode: "+44", flag: "🇬🇧" },
  { code: "DE", name: "Allemagne", dialCode: "+49", flag: "🇩🇪" },
  { code: "ES", name: "Espagne", dialCode: "+34", flag: "🇪🇸" },
  { code: "IT", name: "Italie", dialCode: "+39", flag: "🇮🇹" },
  { code: "PT", name: "Portugal", dialCode: "+351", flag: "🇵🇹" },
  { code: "BE", name: "Belgique", dialCode: "+32", flag: "🇧🇪" },
  { code: "CH", name: "Suisse", dialCode: "+41", flag: "🇨🇭" },
  { code: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦" },
  { code: "AU", name: "Australie", dialCode: "+61", flag: "🇦🇺" },
  { code: "JP", name: "Japon", dialCode: "+81", flag: "🇯🇵" },
  { code: "CN", name: "Chine", dialCode: "+86", flag: "🇨🇳" },
  { code: "BR", name: "Bresil", dialCode: "+55", flag: "🇧🇷" },
  { code: "MX", name: "Mexique", dialCode: "+52", flag: "🇲🇽" },
  { code: "IN", name: "Inde", dialCode: "+91", flag: "🇮🇳" },
  { code: "RU", name: "Russie", dialCode: "+7", flag: "🇷🇺" },
  { code: "MA", name: "Maroc", dialCode: "+212", flag: "🇲🇦" },
  { code: "DZ", name: "Algerie", dialCode: "+213", flag: "🇩🇿" },
  { code: "TN", name: "Tunisie", dialCode: "+216", flag: "🇹🇳" },
  { code: "SN", name: "Senegal", dialCode: "+221", flag: "🇸🇳" },
  { code: "CI", name: "Cote d'Ivoire", dialCode: "+225", flag: "🇨🇮" },
  { code: "NL", name: "Pays-Bas", dialCode: "+31", flag: "🇳🇱" },
  { code: "PL", name: "Pologne", dialCode: "+48", flag: "🇵🇱" },
  { code: "SE", name: "Suede", dialCode: "+46", flag: "🇸🇪" },
  { code: "NO", name: "Norvege", dialCode: "+47", flag: "🇳🇴" },
  { code: "DK", name: "Danemark", dialCode: "+45", flag: "🇩🇰" },
  { code: "FI", name: "Finlande", dialCode: "+358", flag: "🇫🇮" },
  { code: "AT", name: "Autriche", dialCode: "+43", flag: "🇦🇹" },
  { code: "IE", name: "Irlande", dialCode: "+353", flag: "🇮🇪" },
  { code: "GR", name: "Grece", dialCode: "+30", flag: "🇬🇷" },
  { code: "TR", name: "Turquie", dialCode: "+90", flag: "🇹🇷" },
  { code: "KR", name: "Coree du Sud", dialCode: "+82", flag: "🇰🇷" },
  { code: "SA", name: "Arabie Saoudite", dialCode: "+966", flag: "🇸🇦" },
  { code: "AE", name: "Emirats Arabes Unis", dialCode: "+971", flag: "🇦🇪" },
  { code: "EG", name: "Egypte", dialCode: "+20", flag: "🇪🇬" },
  { code: "ZA", name: "Afrique du Sud", dialCode: "+27", flag: "🇿🇦" },
  { code: "NG", name: "Nigeria", dialCode: "+234", flag: "🇳🇬" },
  { code: "AR", name: "Argentine", dialCode: "+54", flag: "🇦🇷" },
  { code: "CL", name: "Chili", dialCode: "+56", flag: "🇨🇱" },
  { code: "CO", name: "Colombie", dialCode: "+57", flag: "🇨🇴" },
  { code: "PE", name: "Perou", dialCode: "+51", flag: "🇵🇪" },
  { code: "VE", name: "Venezuela", dialCode: "+58", flag: "🇻🇪" },
  { code: "TH", name: "Thailande", dialCode: "+66", flag: "🇹🇭" },
  { code: "VN", name: "Vietnam", dialCode: "+84", flag: "🇻🇳" },
  { code: "MY", name: "Malaisie", dialCode: "+60", flag: "🇲🇾" },
  { code: "SG", name: "Singapour", dialCode: "+65", flag: "🇸🇬" },
  { code: "PH", name: "Philippines", dialCode: "+63", flag: "🇵🇭" },
  { code: "ID", name: "Indonesie", dialCode: "+62", flag: "🇮🇩" },
  { code: "NZ", name: "Nouvelle-Zelande", dialCode: "+64", flag: "🇳🇿" },
]
