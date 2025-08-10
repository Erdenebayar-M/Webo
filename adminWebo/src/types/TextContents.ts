type NavItem = {
  item: string
}

type Feature = {
  title: string
  description: string
}

type ActionFeature = {
  image: string
  title: string
  description: string
}

type Plan = {
  title: string
  price: string
  description: string
  buttonTxt: string
}

export type TextContent1 = {
  heroTitle: string
  heroDescription: string
  heroButton1: string
  heroButton2: string
  heroImage: string
  featuresTitle: string
  featuresDescription: string
  features: Feature[]
  actionFeatures: {
    actionTitle: string
    actionDescription: string
    features: ActionFeature[]
  }
  footerText: string
  privacyPolicy: string
  termsOfService: string
}

export type TextContent2 = {
  logo: string
  navLinks: NavItem[]
  navButton: string
  heroTitle: string
  heroDescription: string
  heroButton: string
  features: {
    title: string
    features: Feature[]
  }
  plans: {
    title: string
    plan: Plan[]
  }
  footerText: string
  privacyPolicy: string
  termsOfService: string
}

export type TextContent3 = {
  logo: string
  navLinks: NavItem[]
  navButton: string
  heroTitle: string
  heroDescription: string
  heroButton: string
  advantage: {
    title: string
    description: string
    image: string
  }
  features: {
    title: string
    features: Feature[]
  }
  footerText: string
  privacyPolicy: string
  termsOfService: string
}

export type TextContent =
  | (TextContent1 & { type: 'textContent1' })
  | (TextContent2 & { type: 'textContent2' })
  | (TextContent3 & { type: 'textContent3' })
