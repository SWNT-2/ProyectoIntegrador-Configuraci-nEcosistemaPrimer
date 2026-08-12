# Proyecto Integrador: EcoTrack

**Asignatura:** Configuración del Ecosistema y Primer "Vibe"  
**Proyecto:** EcoTrack — Calculadora de huella de carbono con lenguaje natural  
**Repositorio:** [GitHub](https://github.com/SWNT-2/ProyectoIntegrador-Configuraci-nEcosistemaPrimer)

---

## ¿Qué es este proyecto?

Este proyecto forma parte de la actividad **"Vibe Coding"** de la universidad. La idea es aprender a desarrollar software usando Inteligencia Artificial como copiloto, en lugar de escribir todo el código manualmente.

**EcoTrack** es una aplicación web sencilla donde el usuario escribe en lenguaje normal lo que hizo en el día, y la app calcula cuánto CO₂ generó. Por ejemplo:

```
Entrada:  "Hoy comí carne y viajé 20km en bus"
Salida:   7.18 kg de CO₂
          - Carne: 5.4 kg
          - Bus 20 km: 1.78 kg
```

---

## Entregables de la actividad

| # | Entregable | Dónde está |
|---|-----------|------------|
| 1 | Código fuente funcional | Este repositorio |
| 2 | Archivo `.cursorrules` | [`.cursorrules`](./.cursorrules) |
| 3 | Documento "Vibe Report" | [`Vibe-Report.md`](./Vibe-Report.md) |
| 4 | Captura de Cursor + Replit | ![Entorno Vibe Coding](./docs/screenshots/image.png) |

---

## ¿Qué es Vibe Coding?

Es una forma de programar donde tú describes **qué quieres lograr** en lenguaje natural y la IA escribe el código. Tu rol pasa de "escribir código" a "orquestar la visión":

1. Describes la idea al agente de IA (Cursor)
2. La IA genera el código
3. Pruebas el resultado
4. Si algo falla, le dices a la IA qué corregir
5. Repites hasta que funcione

Las herramientas usadas fueron:
- **Cursor** — IDE con IA integrada (desarrollo local)
- **Replit** — Despliegue en la nube (para tener una URL pública)

---

## Cómo ejecutar el proyecto

### Requisitos previos

- Tener instalado [Node.js](https://nodejs.org) (versión 18 o superior)
- Tener instalado [Cursor](https://cursor.com) (opcional, para ver las reglas del agente)

### Pasos

**1. Clonar el repositorio**

```bash
git clone https://github.com/SWNT-2/ProyectoIntegrador-Configuraci-nEcosistemaPrimer.git
cd ProyectoIntegrador-Configuraci-nEcosistemaPrimer
```

**2. Instalar dependencias**

```bash
npm install
```

**3. Iniciar la aplicación**

```bash
npm run dev
```

**4. Abrir en el navegador**

Ir a: [http://localhost:3000](http://localhost:3000)

**5. Probar**

Escribir en el cuadro de texto algo como:
```
Hoy comí carne y viajé 20km en bus
```
Y presionar el botón **Calcular**.

---

## Despliegue en Replit (nube)

Para tener una URL pública y cumplir con el entregable de Replit:

1. Crear cuenta en [replit.com](https://replit.com)
2. Clic en **Create Repl** → **Import from GitHub**
3. Pegar la URL del repositorio
4. Replit detectará automáticamente la configuración (archivos `.replit` y `replit.nix`)
5. Presionar el botón **Run**
6. La app quedará disponible en una URL como: `https://ecotrack-tunombre.replit.app`
7. Para despliegue permanente: clic en **Deploy** en el panel lateral

---

## Estructura de archivos

```
ProyectoIntegrador-EcoTrack/
│
├── .cursorrules              ← Reglas que le dimos a la IA de Cursor
├── Vibe-Report.md            ← Reflexión escrita sobre el proceso
├── README.md                 ← Este archivo
│
├── app/
│   ├── page.tsx              ← Página principal (interfaz del usuario)
│   ├── page.module.css       ← Estilos de la página
│   ├── layout.tsx            ← Estructura HTML base
│   └── globals.css           ← Estilos generales
│
├── lib/
│   └── carbon-calculator.ts  ← Lógica: lee el texto y calcula el CO₂
│
├── .replit                   ← Configuración para Replit
├── replit.nix                ← Dependencias de Replit
├── package.json              ← Dependencias del proyecto (Next.js, React)
└── docs/screenshots/         ← Carpeta para las capturas de pantalla
```

### ¿Qué hace cada archivo importante?

| Archivo | Función |
|---------|---------|
| `app/page.tsx` | Muestra el formulario y los resultados al usuario |
| `lib/carbon-calculator.ts` | Analiza el texto en español y calcula kg de CO₂ |
| `.cursorrules` | Le dice a Cursor cómo debe comportarse la IA al ayudarte |
| `Vibe-Report.md` | Documento de reflexión sobre la experiencia Vibe Coding |

---

## Actividades que reconoce la app

La app detecta palabras clave en español y calcula emisiones estimadas:

| Categoría | Palabras que reconoce | Emisión estimada |
|-----------|----------------------|-----------------|
| **Alimentación** | carne, pollo, pescado, ensalada, vegetariano | 0.5 – 5.4 kg por porción |
| **Transporte** | bus, coche, tren, avión, bicicleta, caminar | 0 – 0.255 kg por km |
| **Energía** | luz, electricidad, aire acondicionado | 0.45 kg por kWh |

> Los factores de emisión son estimaciones basadas en datos públicos (EPA, Our World in Data). No son mediciones exactas.

---

## Tecnologías utilizadas

| Tecnología | Para qué se usó |
|-----------|----------------|
| **Next.js 14** | Framework web (estructura de la app) |
| **React** | Interfaz de usuario interactiva |
| **TypeScript** | Código con tipos (menos errores) |
| **CSS Modules** | Estilos simples de la página |
| **Cursor IDE** | Desarrollo asistido por IA |
| **Replit** | Despliegue en la nube |

---

## Capturas de pantalla requeridas

Para completar la entrega, tomar 3 capturas y guardarlas en `docs/screenshots/`:

1. **cursor-screenshot.png** — Cursor abierto con el proyecto y el chat del agente visible
- ![alt text](docs/screenshots/image-3.png)
- ![alt text](docs/screenshots/image.png)
2. **replit-screenshot.png** — Replit con la app corriendo
- ![alt text](docs/screenshots/image-1.png)
- link: https://proyecto-integrador-configuraci-n-ecosistema-pr--tomasramirez19.replit.app
3. **app-screenshot.png** — La app en el navegador mostrando un cálculo
- ![alt text](docs/screenshots/image-2.png)

---

## Autor

**Nombre:** Tomas Felipe Ramirez Alvarez  
**Universidad:** Escuela colombiana de ingenieria julio garavito 
**Fecha:** 11 de agosto del 2026

---

## Licencia

Proyecto académico con fines educativos.
