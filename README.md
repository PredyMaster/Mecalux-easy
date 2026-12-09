# Bandeja de expediciones

Simulacro independiente de entrevista frontend. Los requisitos, tiempos y
contrato de la API están en [ENUNCIADO.txt](./ENUNCIADO.txt).

Con Node.js 20.9 o superior y Bun instalados, desde esta carpeta:

```powershell
bun install
bun run dev
```

Abre [localhost:3000](http://localhost:3000). La pantalla inicial muestra el
contenedor de expediciones. El proyecto de partida incluye la API local.

| Archivo | Función |
| --- | --- |
| `src/app/page.tsx` | Página de Next.js y estructura de la pantalla |
| `src/components/shipment-board.tsx` | Punto de partida para el ejercicio |
| `src/app/api/shipments/route.ts` | API local de lectura y alta |
| `src/lib/shipments.ts` | Tipos del dominio |
| `src/components/shipment-board.test.tsx` | Test de arranque y punto de partida para Jest |

Los componentes Button e Input se adaptaron del registro de shadcn/ui y se
distribuyen bajo su [licencia MIT](./LICENSE-shadcn.md).
