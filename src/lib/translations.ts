export type Locale = "pt" | "en";

export const translations = {
  pt: {
    nav: {
      apps: "Apps",
      about: "Sobre",
      contact: "Contato",
    },
    hero: {
      tagline: "Apps com calma e clareza",
      description:
        "Criando aplicativos mobile simples, bonitos e funcionais — um de cada vez.",
      cta: "Ver apps",
    },
    apps: {
      title: "Apps",
      subtitle: "Ferramentas simples para o dia a dia.",
      comingSoon: "Em breve",
      hydrio: {
        name: "Hydrio",
        description:
          "Acompanhe sua hidratação diária de forma simples e visual. Lembretes gentis para manter o hábito.",
      },
      linea: {
        name: "Linea",
        description:
          "Editor de texto minimalista, sem distrações. Escreva com foco e clareza.",
      },
      newApp: {
        name: "Novo app",
        description:
          "Algo novo está a caminho. Fique de olho para novidades em breve.",
      },
    },
    about: {
      title: "Sobre",
      text: "Lume é um estúdio indie de desenvolvimento mobile. Acredito que os melhores aplicativos são aqueles que fazem uma coisa bem feita — sem ruído, sem excesso. Cada app é pensado com cuidado, focando em simplicidade, design limpo e uma experiência que respeita o tempo de quem usa.",
    },
    contact: {
      title: "Contato",
      subtitle: "Quer conversar, dar feedback ou colaborar?",
    },
    footer: {
      copy: "Feito com cuidado.",
    },
  },
  en: {
    nav: {
      apps: "Apps",
      about: "About",
      contact: "Contact",
    },
    hero: {
      tagline: "Apps with calm and clarity",
      description:
        "Crafting simple, beautiful, and functional mobile apps — one at a time.",
      cta: "See apps",
    },
    apps: {
      title: "Apps",
      subtitle: "Simple tools for everyday life.",
      comingSoon: "Coming soon",
      hydrio: {
        name: "Hydrio",
        description:
          "Track your daily hydration in a simple and visual way. Gentle reminders to keep the habit.",
      },
      linea: {
        name: "Linea",
        description:
          "Minimal text editor, distraction-free. Write with focus and clarity.",
      },
      newApp: {
        name: "New app",
        description:
          "Something new is on the way. Stay tuned for updates soon.",
      },
    },
    about: {
      title: "About",
      text: "Lume is an indie mobile development studio. I believe the best apps are the ones that do one thing well — no noise, no excess. Each app is thoughtfully crafted, focusing on simplicity, clean design, and an experience that respects people's time.",
    },
    contact: {
      title: "Contact",
      subtitle: "Want to chat, give feedback, or collaborate?",
    },
    footer: {
      copy: "Made with care.",
    },
  },
};

export type Translations = (typeof translations)["pt"];
