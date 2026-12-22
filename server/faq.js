const FAQ = [
  {
    pattern: /\b(bonjour|salut|bonsoir|coucou)\b/,
    answer: 'Bonjour ! Je peux répondre à vos questions sur les projets, les compétences et les contacts de Blitto.',
  },
  {
    pattern: /\b(qui es.?tu|qui est blitto|presente|a propos|parcours)\b/,
    answer: 'Blitto Enock est étudiant en licence de génie logiciel et développe des applications web adaptées aux besoins des projets.',
  },
  {
    pattern: /\b(projet\w*|realis\w*|portfolio|site en ligne)\b/,
    answer: 'Le portfolio présente Charmigo, Canaan Shop, BGED Immobilier et CMCI Convois. Vous pouvez découvrir chaque projet dans la section « Projets ».',
  },
  {
    pattern: /\b(technolog\w*|competenc\w*|outil\w*|stack|langage\w*)\b/,
    answer: 'Ses technologies incluent HTML, CSS, JavaScript, React, Python, PHP, Supabase, XAMPP, Docker, Git et GitHub.',
  },
  {
    pattern: /\b(contact\w*|joindre|whatsapp|e.?mail|telephone)\b/,
    answer: 'Vous pouvez contacter Blitto sur WhatsApp au +225 07 01 41 21 73 ou consulter son GitHub : https://github.com/enockblitto. Aucun e-mail n’est renseigné sur le portfolio.',
  },
  {
    pattern: /\b(tarif\w*|prix|cout\w*|budget)\b/,
    answer: 'Aucun tarif n’est publié sur le portfolio. Contactez Blitto sur WhatsApp pour discuter de votre besoin.',
  },
  {
    pattern: /\b(rendez.?vous|rdv|reservation)\b/,
    answer: 'La prise de rendez-vous en ligne n’est pas configurée. Vous pouvez contacter Blitto directement sur WhatsApp au +225 07 01 41 21 73.',
  },
  {
    pattern: /\bbged immobilier\b/,
    answer: 'BGED Immobilier est un projet du portfolio consacré à la recherche de logements.',
  },
  {
    pattern: /\bbged\b/,
    answer: 'BGED signifie Blitto Gauze Enock David. C’est aussi le nom de son activité de services numériques : création de sites web et d’applications, design graphique et motion design.',
  },
  {
    pattern: /\b(design\w*|graphi\w*|affiche\w*|pixellab)\b/,
    answer: 'Le portfolio présente des créations graphiques réalisées avec PixelLab. Vous pouvez les voir dans la section « Designs ».',
  },
]

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[’']/g, ' ')
}

export function getFaqAnswer(message) {
  const normalized = normalize(message)
  return FAQ.find(({ pattern }) => pattern.test(normalized))?.answer ?? null
}
