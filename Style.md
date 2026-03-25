🎯 1. Package padrão (já define isso agora)
com.lume.hydrio
com.lume.linea

🎨 2. Paleta oficial (usa isso em tudo)
Background: #0F1115
Primary: #FFFFFF
Accent Glow: #7CBAFF
Secondary Glow: #7C3AED

📱 3. Estrutura do ícone Android (correto)

Android usa:
foreground (ícone)
background (cor)
Background:
#0F1115

🧱 4. Adaptive icon (XML)

Quando for pro Android Studio:

<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/iconBackground"/>
    <foreground android:drawable="@drawable/icon_foreground"/>
</adaptive-icon>

🧩 5. Diferenciação dos apps

Mantém identidade, muda só o detalhe:

💧 Hydrio
ícone: gota (como já fez)
cor: azul (#3EA6FF)
✏️ Linea
ícone: traço/linha
cor: roxo (#7C3AED)

👉 isso é MUITO importante pra criar “família de apps”

<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <rect width="1024" height="1024" rx="220" fill="#0F1115"/>
</svg>

<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow">
      <feGaussianBlur stdDeviation="10" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <rect width="1024" height="1024" rx="220" fill="#0F1115"/>

  <path d="M420 260 L420 760 L720 760"
        stroke="#FFFFFF"
        stroke-width="120"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        filter="url(#glow)"/>
</svg>

<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <rect width="1024" height="1024" rx="512" fill="#000000"/>

  <path d="M420 260 L420 760 L720 760"
        stroke="#FFFFFF"
        stroke-width="120"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"/>
</svg>