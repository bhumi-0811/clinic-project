// Central source of truth for clinic content.
// Keeping this in one file avoids the "duplicated/typo'd data across pages" bugs from before.
//
// Display text (treatment names, category labels, FAQ questions/answers, doctor bio, stat
// labels) now lives in the i18n locale files (src/i18n/locales/*.json) instead of here, so the
// site can be shown in English, Hindi or Marathi. This file keeps the underlying structure
// (slugs, ids, order) — components look up the translated text via useTranslation()'s t()
// using these ids/slugs as keys, e.g. t(`treatmentNames.${slug}`).

export const clinic = {
  name: 'Vijaya Clinics',
  tagline: 'Centre for Skin & Mental Health',
  phone: '9168837837',
  phoneAlt: '8010444800',
  email: 'amitsnikam@gmail.com',
  address: '5, Modern Society, Ring Road, Chatrapati Nagar, Nagpur, Maharashtra 440015',
  mapEmbed: 'https://www.google.com/maps?q=Chhatrapati+Square+Nagpur&output=embed',
  instagram: 'https://www.instagram.com/vijaya_clinics_nagpur',
}

// Doctor fields that don't change by language (proper nouns / formal degree names).
// Translatable fields (designation, bio, specializations, languages) come from
// i18n's `doctorData` namespace — see components/DoctorProfile.jsx and Home.jsx.
export const doctor = {
  name: 'Dr. Amit Nikam',
  qualifications: [
    'MBBS — Jawaharlal Nehru Medical College, Sawangi, Wardha',
    'DDV — College of Physicians and Surgeons, Mumbai',
  ],
}

// id = i18n key in `treatmentCategories`, icon = lucide icon name (resolved in TreatmentCard/Treatments if needed)
export const treatmentCategories = [
  {
    id: 'clinical-disorders',
    icon: 'ShieldPlus',
    treatments: [
      { slug: 'fungal-infections' },
      { slug: 'eczema' },
      { slug: 'psoriasis' },
      { slug: 'herpes' },
      { slug: 'skin-allergy' },
      { slug: 'skin-infection' },
      { slug: 'skin-tags' },
      { slug: 'nail-disorders' },
    ],
  },
  {
    id: 'aesthetic-treatments',
    icon: 'Sparkles',
    treatments: [
      { slug: 'derma-pen' },
      { slug: 'prp-vampire-facial' },
      { slug: 'hydrafacial' },
      { slug: 'carbon-laser-peel' },
      { slug: 'chemical-peels' },
      { slug: 'laser-hair-reduction' },
      { slug: 'skin-tag-removal' },
      { slug: 'photofacial' },
    ],
  },
  {
    id: 'hair-treatments',
    icon: 'Wind',
    treatments: [
      { slug: 'gfc' },
      { slug: 'prp-for-hair' },
      { slug: 'hair-regrowth-therapy' },
      { slug: 'dandruff-scalp-treatment' },
      { slug: 'hair-fall-treatment' },
      { slug: 'hair-thinning' },
      { slug: 'alopecia' },
      { slug: 'trichology' },
    ],
  },
  {
    id: 'skin-anti-aging',
    icon: 'Sun',
    treatments: [
      { slug: 'anti-aging' },
      { slug: 'melasma' },
      { slug: 'pigmentation' },
      { slug: 'acne-treatment' },
      { slug: 'acne-scars' },
      { slug: 'wrinkle-treatment' },
      { slug: 'keloid-treatment' },
      { slug: 'scar-treatment' },
    ],
  },
]

export const allTreatments = treatmentCategories.flatMap((c) =>
  c.treatments.map((t) => ({ ...t, categoryId: c.id }))
)

// key = i18n key in `stats`, value/suffix are language-independent numbers
export const stats = [
  { key: 'experience', value: 12, suffix: '+' },
  { key: 'patients', value: 8000, suffix: '+' },
  { key: 'procedures', value: 150, suffix: '+' },
  { key: 'successRate', value: 98, suffix: '%' },
]
