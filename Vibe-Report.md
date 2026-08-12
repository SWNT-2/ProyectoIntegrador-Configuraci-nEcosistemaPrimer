# Vibe Report — EcoTrack

**Autor:** Tomas Felipe Ramírez Alvarez  
**Fecha:** Agosto 2026

---

## Configuración del agente
Creé el archivo `.cursorrules` en la raíz del repositorio para que la IA de Cursor actuara como copiloto especializado. Las reglas establecen que usamos **Next.js 14 con TypeScript**, estilo minimalista (paleta verde, mucho whitespace) y que todo el cálculo de CO₂ se realice offline con factores de emisión locales. También se definió que la UI sea en español y el código en inglés.

## Dificultades al delegar
1. **Ambigüedad del lenguaje natural** – Frases como "fui al mercado" no mapean a una actividad, mientras que "comí carne y viajé 20 km en bus" sí. Fue necesario iterar con la IA para refinar expresiones regulares y vocabulario en español.
2. **Tentación de sobre‑ingeniería** – La IA sugirió integrar una API de OpenAI para el parsing, pero las reglas pedían autonomía offline, obligándome a curar y validar los factores de emisión propuestos.
3. **Ajustes de despliegue en Replit** – Los archivos `.replit` y `replit.nix` necesitaban correcciones manuales; copié los errores al chat y la IA generó soluciones paso a paso.

## De escribir código a orquestar una visión
Mi flujo cambió de "escribir líneas" a "describir intenciones":
1. **Describí la intención** – "Quiero una app donde el usuario registre su día y vea su huella de carbono con diseño limpio".
2. **Observé y refiné** – Probé la UI, señalé faltas de ejemplos y pedí a la IA que los añadiera.
3. **Curé, no crear** – Jugué el papel de editor jefe, aceptando o rechazando sugerencias según la vibra del producto.

## Conclusión
Configurar el ecosistema (Cursor + reglas + Replit) tomó menos de una hora. Construir el MVP funcional requirió dos horas de iteración conversacional. El resultado es una aplicación desplegable que calcula CO₂ a partir de lenguaje natural, con menos del 10 % del código escrito manualmente. La barrera ya no es saber programar, sino saber **imaginar y comunicar** la visión para que la IA la materialice.

---

*Palabras: ~360*
