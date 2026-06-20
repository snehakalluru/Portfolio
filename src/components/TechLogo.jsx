import React from 'react'

const slugs = {
  'HTML5': 'html5',
  'CSS3': 'css3',
  'JavaScript': 'javascript',
  'React': 'react',
  'React.js': 'react',
  'Vite': 'vite',
  'React Bootstrap': 'reactbootstrap',
  'Tailwind CSS': 'tailwindcss',
  'Bootstrap': 'bootstrap',
  'Python': 'python',
  'FastAPI': 'fastapi',
  'Django': 'django',
  'Node.js': 'nodedotjs',
  'PostgreSQL': 'postgresql',
  'Supabase': 'supabase',
  'Supabase Storage': 'supabase',
  'MongoDB': 'mongodb',
  'OpenAI API': 'openai/ffffff',
  'Gemini API': 'googlegemini',
  'Git': 'git',
  'GitHub': 'github/ffffff',
  'Vercel': 'vercel/ffffff',
  'Render': 'render',
  'VS Code': 'visualstudiocode',
  'Figma': 'figma',
  'Framer Motion': 'framer',
  'React Router DOM': 'reactrouter',
  'React Hook Form': 'reacthookform',
  'Lucide React': 'lucide',
  'React Context API': 'react',
  'React Hooks': 'react',
  'LocalStorage': 'googlechrome',
  'CSS Variables': 'css3',
  'SQLAlchemy': 'sqlalchemy',
  'JWT Authentication': 'jsonwebtokens/ffffff',
  'PDF Generation': 'adobeacrobatreader',
  'html2pdf.js': 'javascript'
}

export default function TechLogo({ name, size = 'md' }) {
  const slug = slugs[name]
  const dimension = size === 'lg' ? 'h-10 w-10' : 'h-6 w-6'

  if (!slug) {
    return (
      <span aria-hidden="true" className={`${dimension} grid place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-xs font-bold text-white`}>
        {name.slice(0, 1)}
      </span>
    )
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}`}
      alt=""
      aria-hidden="true"
      width={size === 'lg' ? 40 : 24}
      height={size === 'lg' ? 40 : 24}
      loading="lazy"
      className={`${dimension} object-contain transition-transform duration-300 group-hover:scale-110`}
    />
  )
}
