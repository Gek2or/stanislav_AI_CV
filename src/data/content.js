import fi from './fi.js'
import en from './en.js'
import uk from './uk.js'
import ru from './ru.js'

export const languages = [
  { id: 'fi', label: 'FI', name: 'Suomi' },
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'uk', label: 'UA', name: 'Українська' },
  { id: 'ru', label: 'RU', name: 'Русский' },
]

export const sharedProfile = {
  name: 'Stanislav Kosytskyy',
  initials: 'SK',
  email: 'stanislavkosytskyy@gmail.com',
  phone: '+358 45 78767567',
  phoneHref: 'tel:+3584578767567',
  githubUrl: 'https://github.com/Gek2or',
  portfolioUrl: 'https://gek2or.github.io/stanislav_AI_CV/',
  cvFiles: {
    fi: 'Stanislav_Kosytskyy_CV_FI.pdf',
    en: 'Stanislav_Kosytskyy_CV_EN.pdf',
  },
}

export const content = { fi, en, uk, ru }
