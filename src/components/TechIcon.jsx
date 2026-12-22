const icons = {
  html5: (
    <>
      <path fill="#E34F26" d="M6 3h28l-2.6 30L20 37 8.6 33z" />
      <path fill="#fff" d="M13 10h15l-.3 3H16l.3 3h11l-.9 10-6.4 2-6.2-2-.4-5h3.2l.2 2.7 3.3 1 3.3-1 .4-4.5H13.5z" />
    </>
  ),
  css3: (
    <>
      <path fill="#1572B6" d="M6 3h28l-2.6 30L20 37 8.6 33z" />
      <path fill="#fff" d="M13 10h15l-.3 3H16l.3 3h11l-.9 10-6.4 2-6.2-2-.4-5h3.2l.2 2.7 3.3 1 3.3-1 .4-4.5H13.5z" />
    </>
  ),
  javascript: (
    <>
      <path fill="#F7DF1E" d="M4 4h32v32H4z" />
      <path fill="#171717" d="M21 29.2c.7 1.1 1.5 1.8 3 1.8 1.2 0 1.9-.6 1.9-1.4 0-1-.8-1.4-2.1-2l-.7-.3c-2-.9-3.4-2-3.4-4.3 0-2.1 1.6-3.7 4.2-3.7 1.8 0 3.1.6 4 2.2l-2.2 1.4c-.5-.9-1-1.2-1.8-1.2-.8 0-1.3.5-1.3 1.2 0 .8.5 1.2 1.8 1.8l.7.3c2.4 1 3.8 2.1 3.8 4.5 0 2.6-2 4-4.8 4-2.7 0-4.4-1.3-5.2-3.1zm-10 .3c.5.9 1 1.5 2 1.5.9 0 1.4-.4 1.4-2V19.5h2.8v9.6c0 3-1.7 4.4-4.1 4.4-2.2 0-3.5-1.1-4.2-2.8z" />
    </>
  ),
  react: (
    <>
      <circle cx="20" cy="20" r="3.2" fill="#61DAFB" />
      <g fill="none" stroke="#61DAFB" strokeWidth="1.8">
        <ellipse cx="20" cy="20" rx="17" ry="6.5" />
        <ellipse cx="20" cy="20" rx="17" ry="6.5" transform="rotate(60 20 20)" />
        <ellipse cx="20" cy="20" rx="17" ry="6.5" transform="rotate(120 20 20)" />
      </g>
    </>
  ),
  python: (
    <>
      <path fill="#3776AB" d="M19 4c-7 0-8 3-8 7v4h10v2H7c-4 0-6 3-6 8s2 8 6 8h4v-5c0-4 3-7 7-7h9c3 0 5-2 5-5v-5c0-5-4-7-13-7zm-4 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
      <path fill="#FFD43B" d="M21 36c7 0 8-3 8-7v-4H19v-2h14c4 0 6-3 6-8s-2-8-6-8h-4v5c0 4-3 7-7 7h-9c-3 0-5 2-5 5v5c0 5 4 7 13 7zm4-4a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
    </>
  ),
  php: (
    <>
      <ellipse cx="20" cy="20" rx="18" ry="11" fill="#777BB4" />
      <text x="20" y="24" fill="#fff" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Arial, sans-serif">php</text>
    </>
  ),
  supabase: (
    <>
      <path fill="#3ECF8E" d="M21 3c.7-1 2.2-.5 2.2.7v12h10c1.3 0 2 1.4 1.3 2.4L19 37c-.8 1-2.3.5-2.3-.8V24H6.5c-1.2 0-1.9-1.4-1.2-2.4z" />
      <path fill="#249C6B" d="M23.2 15.7v7.1c0 .7-.5 1.2-1.2 1.2h-5.3v12.2c0 1.3 1.5 1.8 2.3.8l15.5-18.9c.8-1 .1-2.4-1.2-2.4z" />
    </>
  ),
  xampp: (
    <>
      <circle cx="20" cy="20" r="17" fill="none" stroke="#FB7A24" strokeWidth="3" />
      <path d="M13 13l14 14M27 13L13 27" stroke="#FB7A24" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  docker: (
    <>
      <g fill="#2496ED">
        <rect x="6" y="17" width="5.5" height="5" rx="0.8" />
        <rect x="12.5" y="17" width="5.5" height="5" rx="0.8" />
        <rect x="19" y="17" width="5.5" height="5" rx="0.8" />
        <rect x="12.5" y="11" width="5.5" height="5" rx="0.8" />
        <rect x="19" y="11" width="5.5" height="5" rx="0.8" />
        <rect x="19" y="5" width="5.5" height="5" rx="0.8" />
      </g>
      <path fill="#2496ED" d="M3 24c0-1 .6-1.6 1.6-1.6H31c1.6-3.4 4.4-3 5.2-2.4-.4 3.6-3.4 4-4.4 4-1.8 6-9 9-16.6 6.8C10.4 29.2 3 28 3 24z" />
    </>
  ),
  git: (
    <>
      <path fill="#F05032" d="M37 18.6L21.4 3a2.2 2.2 0 0 0-3.1 0l-3.2 3.2 4 4a2.6 2.6 0 0 1 3.3 3.3l3.9 3.9a2.6 2.6 0 1 1-1.6 1.5l-3.6-3.6v9.5a2.6 2.6 0 1 1-2.1 0v-9.6a2.6 2.6 0 0 1-1.4-3.4l-3.9-4L3 18.3a2.2 2.2 0 0 0 0 3.1L18.6 37a2.2 2.2 0 0 0 3.1 0L37 21.7a2.2 2.2 0 0 0 0-3.1z" />
    </>
  ),
  github: (
    <path fill="#181717" d="M20 2.5a17.5 17.5 0 0 0-5.5 34.1c.9.2 1.2-.4 1.2-.9v-3.1c-4.9 1.1-5.9-2.1-5.9-2.1-.8-2-2-2.5-2-2.5-1.6-1.1.1-1.1.1-1.1 1.7.1 2.6 1.8 2.6 1.8 1.5 2.6 3.9 1.9 4.9 1.4.2-1.1.6-1.9 1.1-2.3-3.9-.4-8-1.9-8-8.6 0-1.9.7-3.5 1.8-4.8-.2-.4-.8-2.2.2-4.7 0 0 1.5-.5 4.8 1.8a16.5 16.5 0 0 1 8.8 0c3.3-2.3 4.8-1.8 4.8-1.8 1 2.5.4 4.3.2 4.7 1.1 1.3 1.8 2.9 1.8 4.8 0 6.7-4.1 8.2-8 8.6.6.5 1.2 1.5 1.2 3v4.9c0 .5.3 1.1 1.2.9A17.5 17.5 0 0 0 20 2.5z" />
  ),
}

export default function TechIcon({ name }) {
  const icon = icons[name]

  if (!icon) {
    return null
  }

  return (
    <svg
      className={`tech-logo tech-logo-${name}`}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      role="img"
      aria-label={`Logo ${name}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {icon}
    </svg>
  )
}
