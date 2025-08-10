import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { reactive } from 'vue'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getCustomStyle = (color: string) => {
  if (color.includes('linear-gradient')) {
    return {
      backgroundImage: color,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }
  }
  return { color }
}

export const isSubmitted = reactive({
  submitted: false,
  submit() {
    this.submitted = true
    setTimeout(() => {
      this.submitted = false
    }, 1000)
  },
})

export const updateText = (key: string, event: Event, textContent: object) => {
  const target = event.target as HTMLElement
  const newValue = target.innerText.trim()

  const keys = key.split('.')
  let current: any = textContent

  for (let i = 0; i < keys.length - 1; i++) {
    const part = keys[i]

    if (part.includes('[')) {
      const [arrayKey, index] = part.match(/([a-zA-Z]+)\[(\d+)\]/)!.slice(1)
      current = current[arrayKey][Number(index)]
    } else {
      current = current[part]
    }
  }

  const finalKey = keys[keys.length - 1] as keyof typeof current
  current[finalKey] = newValue
}
