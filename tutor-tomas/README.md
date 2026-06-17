# Tutor Matemáticas — Tomás PUCV

Webapp de tutoría de matemáticas con IA para el curso de Administración Pública.

## Materias incluidas
- Números Reales y Recta Numérica
- Lógica Proposicional
- Lógica Cuantificacional
- Teoría de Conjuntos
- Funciones: Dominio y Recorrido
- Funciones: Inyectiva, Sobreyectiva, Biyectiva
- Funciones Exponenciales y Logarítmicas
- Interés Simple

## Deploy en Vercel

1. Importa este repositorio en [vercel.com](https://vercel.com)
2. En **Settings → Environment Variables** agrega:
   - `ANTHROPIC_API_KEY` = tu API key de [console.anthropic.com](https://console.anthropic.com)
3. Haz Redeploy

## Desarrollo local

```bash
npm install
npm run dev
```

Crea un archivo `.env.local` con:
```
ANTHROPIC_API_KEY=tu_api_key_aqui
```
