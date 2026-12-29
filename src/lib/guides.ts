export const guides: Record<string,string[][]> = {
  "kalkulator-pdv": [
    [
      "Kako izdvojiti PDV iz cijene?",
      "How do I extract VAT?",
      "Ako na računu piše 117 KM s uključenih 17% PDV-a, upiši 117 i označi da je porez uključen. Osnovicu dobivaš dijeljenjem sa 1,17. Razlika između ukupnog iznosa i osnovice iznosi 17 KM. Izravnim oduzimanjem 17% od 117 dobio bi 97,11 KM jer bi računao postotak na veći iznos.",
      "For a total of 117 including 17% VAT, enter 117 and tick the box. Divide by 1.17 to get the base of 100. Subtracting 17% of 117 instead gives 97.11 because it applies the percentage to the larger amount."
    ],
    [
      "Zašto se zbroj može razlikovati za nekoliko centi?",
      "Why can totals differ by a few cents?",
      "Kalkulator zaokružuje na dvije decimale za jedan uneseni iznos. Ako račun sadrži više stavki zaokruženih zasebno, usporedi svaku s odgovarajućim retkom računa. Za različite stope ponovi izračun po stopi.",
      "This tool rounds a single amount to two decimals. If each invoice line is rounded separately, compare one line at a time. For mixed rates, calculate each rate separately."
    ]
  ],
  "kalkulator-radnih-sati": [
    [
      "Kako minute pretvoriti u dio sata?",
      "How do I convert minutes to decimal hours?",
      "Podijeli minute sa 60. Smjena od 7 sati i 15 minuta traje 7,25 sati. Uz satnicu od 12 EUR dobivaš 87 EUR. Pri prijepisu u evidenciju provjeri traži li obrazac zapis 7:15 ili decimalni broj 7,25.",
      "Divide minutes by 60. Seven hours and 15 minutes is 7.25 hours. At 12 EUR per hour that comes to 87 EUR. Check whether the timesheet expects 7:15 or 7.25."
    ],
    [
      "Što ako se satnica promijeni usred smjene?",
      "What if my rate changes mid-shift?",
      "Podijeli smjenu na dva razdoblja i izračunaj svako zasebno. Pauzu oduzmi samo u razdoblju u kojem je bila. Alat računa prema vremenu na satu, bez promjene ljetnog vremena, poreza i automatskih dodataka za noćni rad.",
      "Calculate each pay period separately. Deduct a break only in the period where it occurred. The calculation uses clock time and excludes daylight saving adjustments, taxes and automatic night premiums."
    ]
  ],
  "kalkulator-godisnjeg-odmora": [
    [
      "Koliko dana upisati u zahtjev?",
      "How many days should I request?",
      "Za odmor od petka do ponedjeljka kalendar pokazuje četiri dana. Uz slobodnu subotu i nedjelju trošiš dva dana godišnjeg. Radiš li subotom, označi tu opciju pa će rezultat biti tri dana.",
      "Friday through Monday spans four calendar days. A Monday–Friday schedule uses two leave days. Include working Saturdays to get three."
    ],
    [
      "Kako izbjeći dvostruko brojanje?",
      "How do I avoid double counting?",
      "Ponovljeni datum računa se samo jednom. Blagdan u nedjelju ne smanjuje broj radnih dana drugi put. Za smjenski rad usporedi rezultat s rasporedom poslodavca. Alat ne određuje koliko ti dana godišnjeg pripada.",
      "Duplicate dates count once. A holiday on Sunday cannot reduce the total again. Check shift schedules against your roster. The calculator does not determine your annual entitlement."
    ]
  ],
  "bmi-kalkulator": [
    [
      "Zašto unosim centimetre?",
      "Why enter centimetres?",
      "Za visinu od 1,75 m upiši 175. Kalkulator prvo dijeli centimetre sa 100, zatim masu dijeli kvadratom visine u metrima. Ako imaš podatke u drugim jedinicama, prije izračuna ih pretvori u kilograme i centimetre.",
      "For 1.75 m, enter 175. The calculator divides centimetres by 100, then divides weight by squared height in metres. Convert other units to kilograms and centimetres first."
    ],
    [
      "Što rezultat može pokazati?",
      "What does this number tell me?",
      "Dvije osobe iste visine i mase imaju isti BMI iako mogu imati različite udjele mišića i masnog tkiva. Za djecu i tinejdžere potrebna je procjena prema dobi i spolu. Ovaj alat ne daje preporuke za promjenu težine.",
      "Two people with the same height and weight have the same BMI even if their body composition differs. Children and teenagers need age- and sex-specific assessment. This tool does not recommend weight changes."
    ]
  ]
};
