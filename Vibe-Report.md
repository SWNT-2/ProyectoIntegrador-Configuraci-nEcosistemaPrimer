# Vibe Report — EcoTrack

**Autor:** Tomas  
**Proyecto:** Proyecto Integrador — Configuración del Ecosistema y Primer "Vibe"  
**Fecha:** Agosto 2026

---

## Configuración del Agente

Creé el archivo `.cursorrules` en la raíz del repositorio para definir la personalidad y restricciones de la IA copiloto. Las reglas establecen que el proyecto usa **Next.js 14 con TypeScript**, prioriza código modular en `lib/` y componentes en `app/`, y mantiene una estética minimalista con paleta verde eco. También definí que la interfaz debe estar en español, el código en inglés, y que el MVP funcione sin APIs externas en runtime — el parsing de lenguaje natural y el cálculo de CO₂ se resuelven localmente con reglas y factores de emisión documentados.

Esta configuración transformó la IA de un autocompletado genérico a un **especialista del dominio**: cada prompt heredaba contexto sobre EcoTrack, evitando decisiones arbitrarias de stack o estilo.

## Dificultades al Delegar el Código

La principal fricción fue la **ambigüedad del lenguaje natural**. Frases como "fui al mercado" no mapean a una actividad de emisión, mientras que "comí carne y viajé en bus" sí contiene dos actividades detectables. Tuve que iterar varias veces con el agente para refinar las expresiones regulares y los keywords en español, incluyendo variantes con y sin tildes.

Otra dificultad fue resistir la tentación de sobre-ingeniería: el agente inicialmente sugirió integrar una API de OpenAI para el parsing, pero las reglas del proyecto pedían autonomía offline. Delegar significó también **revisar y curar** los factores de emisión — la IA propuso valores, pero yo verifiqué que fueran razonables según fuentes como Our World in Data.

Finalmente, la configuración de Replit requirió ajustes manuales en `.replit` y `replit.nix` que el agente no conocía de memoria; copié errores de despliegue al chat y el agente propuso correcciones iterativamente.

## De Escribir Código a Orquestar una Visión

El cambio más notable fue mental, no técnico. En lugar de pensar en funciones y sintaxis, mi flujo fue:

1. **Describir la intención:** "Quiero una app donde el usuario escriba su día y vea su huella de carbono con un diseño limpio y profesional."
2. **Observar y refinar:** Probé la interfaz, noté que faltaban ejemplos clicables, y pedí al agente que los agregara.
3. **Curar, no crear:** Mi rol fue juzgar si el resultado "se sentía" como EcoTrack — no escribir cada línea de CSS.

Pasé de preocuparme por paréntesis y puntos y coma a preocuparme por la **experiencia del usuario y la lógica del producto**. La sintaxis se convirtió en un subproducto de la visión, exactamente como describe el concepto de Vibe Coding.

## Conclusión

Configurar el ecosistema (Cursor + reglas + Replit) tomó menos de una hora. Construir el MVP funcional tomó otras dos horas de iteración conversacional. El resultado es una aplicación desplegable que calcula CO₂ a partir de lenguaje natural — sin que yo haya escrito manualmente más del 10% del código final.

La barrera ya no es saber programar; es saber **describir lo que quieres** y **guidar con criterio** lo que la IA produce.

---

*Palabras: ~380*
