const KEY = 'company_profile_v1'

const defaultCompany = {
  name: 'Tu Empresa',
  tagline: 'Impulsando resultados con innovación',
  mission: 'Nuestra misión es crear valor sostenible para nuestros clientes.',
  vision: 'Ser referentes en soluciones digitales de alto impacto.',
  values: 'Innovación, Transparencia, Colaboración, Excelencia',
  website: 'https://www.tu-empresa.com',
  email: 'contacto@tu-empresa.com',
  phone: '+51 900 000 000',
  address: 'Ciudad, País',
  employees: 12,
  projects: 38,
  growth: 24, // % YoY
  logoUrl: '',
  coverUrl: '',
}

export function getCompany() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultCompany
    return { ...defaultCompany, ...JSON.parse(raw) }
  } catch {
    return defaultCompany
  }
}

export function saveCompany(data) {
  const payload = { ...defaultCompany, ...data }
  localStorage.setItem(KEY, JSON.stringify(payload))
  return payload
}
