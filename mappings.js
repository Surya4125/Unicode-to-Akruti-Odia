// Unicode to Akruti Odia Converter Mappings
// Contains all character and conjunct mappings for Unicode Odia to Akruti ASCII conversion

// Basic character mappings (Unicode -> Akruti) - EXACT from original
const unicodeToAkrutiCharMap = [
    "\u0964", "ö", // \u0964 Devanagari Danda with Odia purnachheda
    "।", "ö", // purnacheda
    "୍ମ" , "à" ,// ma phala
    "୍ମୃ" , "á" ,// (halanta)m-Rû
    "୍ର" , "â" ,// ra phala
    "୍ଲ" , "ä" ,// la phala
    "୍ଳ" , "æ" ,// halanta-La
    "୍ସ" , "è" ,// halanta-sa
    "୍ଯ" , "ý" ,// ja phala (ଯ archaic ya)
    "୍ୟ" , "ý" ,// ya phala (ୟ modern ya)  ← ADDED: was missing
    "ିଁ" , "ó" ,// chandrabindu i-kara
    "ୱ", "Iß" ,//wa
    "ଡ଼" , "Wÿ" ,// Da with bindu
    "ଢ଼" , "Xÿ" ,// Dha with bindu
    "ଥି" , "[ô" ,// thi
    "ଧି" , "]ô" ,// dhi 
    "ଖି" , "Lô" ,// khi
    "ତ୍ମ" , "cô" ,// tma
    "ତ୍ପ" , "_ô" ,// tpa
    "ା" , "û" ,// aa kara
    "ି" , "ò" ,// i kara
    "ୀ" , "ú" ,// dirgha i kara
    "ୁ" , "ê" ,// u kara
    "ୂ" , "ì" ,// dirgha u kara
    "ୃ" , "é" ,// ru kara
    "ଁ" , "ñ" ,// chandrabindu
    "ଂ" , "õ" ,// anuswara
    "ଃ" , "ü" ,// bisarga
    "୍" , "þ" ,// halanta
    "୍‌" , "¨" ,// halanta with zero width non-joiner
    "୧" , "1" ,// Numeric 1
    "୨" , "2" ,// Numeric 2
    "୩" , "3" ,// Numeric 3
    "୪" , "4" ,// Numeric 4
    "୫" , "5" ,// Numeric 5
    "୬" , "6" ,// Numeric 6
    "୭" , "7" ,// Numeric 7
    "୮" , "8" ,// Numeric 8
    "୯" , "9" ,// Numeric 9
    "୦" , "0" ,// Numeric 0
    "୰" , "#" ,// isshar
    "ଽ" , "$" ,// avagraha
    "ଌ" , "&" ,// lu
    "୍ରୁ" , "î" ,// halanta-r-u
    "୍ରୂ" , "ï" ,// halanta-r-dirgha u
    // ── Full conjunct Unicode sequences (MUST be before halanta+single-char entries) ──
    "ତ୍ତ" , "©" ,// tta   ← prevents ତ୍ being consumed before ତ୍ତ matches
    "ଣ୍ଟ" , "<" ,// NTa   ← prevents ଣ୍ being consumed before ଣ୍ଟ matches
    "ନ୍ତ" , "«" ,// nta
    "ଟ୍ଟ" , "…" ,// TT
    "ଣ୍ଣ" , "‰" ,// NN
    "ଣ୍ଡ" , "Š" ,// ND
    "ଣ୍ଠ" , "Œ" ,// NTh
    "ଣ୍ଢ" , "‹" ,// NDh
    "ଜ୍ଜ" , "{" ,// jja
    "ଦ୍ଦ" , "Ÿ" ,// dda
    "ଦ୍ଧ" , "¡" ,// ddha
    "ପ୍ପ" , "®" ,// ppa
    "ବ୍ବ" , "±" ,// bba
    "ଚ୍ଚ" , "y" ,// cca
    "ଚ୍ଛ" , "z" ,// ccha
    "ଷ୍ଟ" , "Á" ,// ShTa
    "ଷ୍ଠ" , "Â" ,// ShTha
    "କ୍ଷ" , "l" ,// ksha
    "ଙ୍କ" , "u" ,// nka
    "ଙ୍ଖ" , "v" ,// nkha
    "ଙ୍ଗ" , "w" ,// nga
    "ଙ୍ଘ" , "x" ,// ngha
    "ଞ୍ଚ" , "*" ,// ncha
    "ଞ୍ଛ" , "‚" ,// nchha
    "ଞ୍ଜ" , "¬" ,// nja
    "ସ୍ତ" , "É" ,// sta
    "ସ୍ଥ" , "iÚ",// stha
    // ── Halanta + single consonant (fallback stacked forms) ──
    "୍କ" , "Ñ" ,// halanta-k
    "୍ଖ" , "Ò" ,// halanta-kh
    "୍ଗ" , "Ó" ,// halanta-g
    "୍ଚ" , "Ô" ,// halanta-c
    "୍ଜ" , "Õ" ,// halanta-j
    "୍ଟ" , "Ö" ,// halanta-T
    "୍ଠ" , "×" ,// halanta-Th
    "୍ଡ" , "Ø" ,// halanta-D
    "୍ଣ" , "Ù" ,// halanta-N
    "୍ଥ" , "Ú" ,// halanta-th
    "୍ଧ" , "Û" ,// halanta-dh
    "୍ନ" , "Ü" ,// halanta-n
    "୍ପ" , "Ý" ,// halanta-p
    "୍ଫ" , "Þ" ,// halanta-ph
    "୍ୱ" , "ß" ,// halanta-wa
    "ଆ" , "@û" ,// aa (independent)
    "ଅ" , "@" ,// a
    "ଇ" , "A" ,// i
    "ଈ" , "B" ,// dirgha i
    "ଉ" , "C" ,// u
    "ଊ" , "D" ,// dirgha u
    "ଋ" , "E" ,// R
    "ୠ" , "F" ,// RR
    "ଏ" , "G" ,// e
    "ଐ" , "H" ,// ai
    "ଓ" , "I" ,// o
    "ଔ" , "J" ,// au
    "କ" , "K" ,// k
    "ଖ" , "L" ,// kh
    "ଗ" , "M" ,// g
    "ଘ" , "N" ,// gh
    "ଙ" , "O" ,// nga
    "ଚ",  "P" ,// c
    "ଛ", "Q" ,// ch
    "ଜ", "R" ,// j
    "ଝ", "S" ,// jh
    "ଞ", "T" ,// Nya
    "ଟ" , "U" ,// T
    "ଠ" , "V" ,// Th
    "ଡ" , "W" ,// D
    "ଢ" , "X" ,// Dh
    "ଣ" , "Y" ,// N
    "ତ" , "Z" ,// t
    "ଥ" , "[" ,// th
    "ଦ" , "\\" ,// d
    "ଧ" , "]" ,// dh
    "ନ" , "^" ,// n
    "ଯ" , "~" ,// y (archaic)
    "ପ", "_" ,// p
    "ଫ", "`" ,// ph
    "ବ", "a" ,// b
    "ଭ", "b" ,// bh
    "ମ", "c" ,// m
    "ୟ" , "d" ,// ya (modern)
    "ର" , "e" ,// r
    "ଲ" , "f" ,// l
    "ଶ" , "g" ,// S (talabya sa)
    "ଷ" , "h" ,// sh (murdhanya sa)
    "ସ" , "i" ,// s
    "ହ" , "j" ,// h
    "ଳ" , "k" ,// L
];

// Yuktakshar (conjunct) mappings - EXACT from original
const yuktakshar = {
        "^þù" : "ù^þ",  // ନ୍େ to ନେ୍ (for ସନ୍ଦେହ, ପିନ୍ଧେ etc)
        "WþW" : "WØ",   // dda ଡ୍ଡ
        "þIß" : "ß" ,   // dwa
        "^þ[" : "^Ú" ,  // ntha
        "WþM" : "WÓ" ,  // ଡ୍ଗ
        "\u005cþM" : "\u005cÓ", // ଦ୍ଗ
        "RðþR" : "{ð" , // ର୍ଜ୍ଜ
        "PðþQ" : "zð" , // ର୍ଚ୍ଛ
        "YðþY" : "‰ð" , // ର୍ଣ୍ଣ
        "ZþK"  : "}" ,  // ତ୍କ
        "aþa"  : "±" ,  // ବ୍ବ
        "fþ`"  : "fÞ" , // ଲ୍ଫ
        "oâ"   : "KÖâ", // କ୍ଟ୍ର
        "KþhþY": "Ð" ,  // କ୍ଷ୍ଣ
        "KþK"  : "KÑ" , // କ୍କ
        "ZðþZ" : "ð" ,  // ର୍ତ୍ତ
        "iþ["  : "iÚ" , // ସ୍ଥ
        "\u005cþù\u005c" : "ùŸ",  // ଦ୍ଦେ
        "\u005cðþ\u005c" : "Ÿð" , // ର୍ଦ୍ଦ
        "\u005cðþù\u005c": "ùŸð", // ର୍ଦ୍ଦେ
        "iþ[ý" : "iÚý" , // ସ୍ଥ୍ୟ
        "^þ¤"  : "§ý" ,  // ନ୍ଧ୍ୟ
        "PðþP" : "yð" ,  // ର୍ଚ୍ଚ
        "\u005cðþ]" : "¡ð" , // ର୍ଦ୍ଧ
        "aþR"  : "aÔ" , // ବ୍ଜ
        "fþ_"  : "fÝ" , // ଲ୍ପ
        "YþU"  : "<"  , // ଣ୍ଟ
        "UþU"  : "…"  , // ଟ୍ଟ
        "cþ_"  : "µ"  , // ମ୍ପ
        "cþ`"  : "¶"  , // ମ୍ଫ
        "YþY"  : "‰"  , // ଣ୍ଣ
        "YþW"  : "Š"  , // ଣ୍ଡ
        "YþV"  : "Œ"  , // ଣ୍ଠ
        "Zà"   : "™"  , // ତ୍ମ
        "ZþZ"  : "©"  , // ତ୍ତ   ← KEY FIX: was missing entirely
        "ZèÜ"  : "œ"  , // ତ୍ସ୍ନ
        "Zè"   : "›"  , // ତ୍ସ
        "\u005cþ\u005c" : "Ÿ" , // ଦ୍ଦ
        "RþR"  : "{"  , // ଜ୍ଜ
        "RþS"  : "|"  , // ଜ୍ଝ
        "\u005cþ]" : "¡" , // ଦ୍ଧ
        "¡ô"   : "¡ò" , // ଦ୍ଧି
        "\u005cþN" : "¢" , // ଦ୍ଘ
        "]ý"   : "¤"  , // ଧ୍ୟ
        "^þ\\" : "¦"  , // ନ୍ଦ
        "^þ]"  : "§"  , // ନ୍ଧ
        "«â"   : "ª"  , // ନ୍ତ୍ର
        "^þZ"  : "«"  , // ନ୍ତ    ← must come AFTER «â
        "TþR"  : "¬"  , // ଞ୍ଜ
        "TþS"  : "ƒ"  , // ଞ୍ଝ
        "_þ_"  : "®"  , // ପ୍ପ
        "_þZ"  : "¯"  , // ପ୍ତ
        "_è"   : "°"  , // ପ୍ସ
        "aþ\\" : "±"  , // ବ୍ଦ
        "aþ]"  : "²"  , // ବ୍ଧ
        "cþa"  : "´"  , // ମ୍ବ
        "cþb"  : "¸"  , // ମ୍ଭ
        "cà"   : "¹"  , // ମ୍ମ
        "fþK"  : "º"  , // ଲ୍କ
        "fþM"  : "»"  , // ଲ୍ଗ
        "gþQ"  : "¼"  , // ଶ୍ଛ
        "gþP"  : "½"  , // ଶ୍ଚ
        "hþY"  : "¾"  , // ଷ୍ଣ
        "hþ_"  : "¿"  , // ଷ୍ପ
        "hþ`"  : "À"  , // ଷ୍ଫ
        "hþU"  : "Á"  , // ଷ୍ଟ
        "hþV"  : "Â"  , // ଷ୍ଠ
        "hþK"  : "Ã"  , // ଷ୍କ
        "iþK"  : "Ä"  , // ସ୍କ
        "iþL"  : "Å"  , // ସ୍ଖ
        "iþ_"  : "Æ"  , // ସ୍ପ
        "iþ`"  : "Ç"  , // ସ୍ଫ
        "iþZâ" : "È"  , // ସ୍ତ୍ର
        "iþZ"  : "É"  , // ସ୍ତ
        "iç"   : "Ê"  , // ସ୍ବ
        "kþK"  : "Ë"  , // ଳ୍କ
        "kþ_"  : "Ì"  , // ଳ୍ପ
        "kþ`"  : "Í"  , // ଳ୍ଫ
        "Zþ["  : "Î"  , // ତ୍ଥ
        "kæ"   : "Ï"  , // ଳ୍ଳ
        "KþZ"  : "q"  , // କ୍ତ
        "lþY"  : "Ð"  , // kshna (alt)
        "þ^"   : "Ü"  , // ହ୍ନ
        "PþQ"  : "z"  , // ଚ୍ଛ
        "OþM"  : "w"  , // ଙ୍ଗ   ← nga: was present, kept
        "Kþh"  : "l"  , // କ୍ଷ
        "OþK"  : "u"  , // ଙ୍କ   ← nka: KEY FIX (was present but check order)
        "OþL"  : "v"  , // ଙ୍ଖ
        "OþN"  : "x"  , // ଙ୍ଘ
        "YþX"  : "‹"  , // ଣ୍ଢ
        "PþP"  : "y"  , // ଚ୍ଚ
        "RþT"  : "m"  , // ଜ୍ଞ
        "\u005cþb" : "n" , // ଦ୍ଭ
        "KþU"  : "o"  , // କ୍ଟ
        "KþUâ" : "p"  , // କ୍ଟ୍ର
        "Kè"   : "r"  , // କ୍ସ
        "Mþ\\" : "s"  , // ଗ୍ଦ
        "Mþ]"  : "t"  , // ଗ୍ଧ
        "TþP"  : "*"  , // ଞ୍ଚ
        "TþQ"  : "‚"  , // ଞ୍ଛ
        "ñò"   : "ó"  , // chandrabindu + i-matra
        "eþ[ò" : "[ôð", // ଆର୍ଥିକ
        "eþ]ò" : "]ôð", // ବର୍ଧିତ
        // ── ya-phala on reph-bearing syllables ────────────────
        // ର୍ଯ୍ୟ / ର୍ୟ : reph + ya + ya-phala
        // After basic subst: e=ର, þ=୍, d=ୟ, ý=ya-phala
        // "edý" → reph floats right: base=dý, reph=ð → "dýð"
        // This is handled by the reph engine, but add explicit:
        "dý"   : "dý" , // ୟ + ya-phala (pass-through, reph engine places ð)
        //"~ý"   : "dý" , // ଯ + ya-phala → same glyph as ୟ+ya-phala
};
