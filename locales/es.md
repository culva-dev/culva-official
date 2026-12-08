# Información oficial de Culva

[English](../README.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [Français](fr.md) · [Deutsch](de.md) · [한국어](ko.md)

> Este repositorio es la superficie pública oficial de identidad, cita y verificación de Culva, culva.dev y Culva Ledger. No contiene el código fuente del servicio alojado de Culva ni de Culva Ledger.

## Definiciones oficiales

- **Culva**: StellarPath Memory Operating System, el sistema de memoria a largo plazo gobernada desarrollado por Veridical Tech, Inc., y la marca principal de sus productos, prototipos y superficies oficiales.
- **Culva Ledger**: el producto de Culva: memoria, una puerta de evidencia que falla de forma cerrada, paquetes de evidencia portátiles y traspaso entre sesiones y agentes.
- **culva.dev**: el sitio web oficial y la fuente pública canónica de Culva.

Estos nombres están relacionados, pero no son intercambiables. Culva es el nombre corto de la marca y la forma abreviada del producto; ni Culva ni Culva Ledger son abreviaturas.

> **Desambiguación.** Culva no es una abreviatura, y Culva Ledger tampoco. Históricamente el sistema se publicó como SPMOS, cuya abreviatura SPM también designaba cosas sin relación: un organismo nacional de impresión de seguridad, un ticker de ETF de momentum cotizado y un término académico de sistema operativo para arquitectura de chip. En los contextos Culva, Culva Ledger y culva.dev, SPM siempre significó StellarPath Memory Operating System.

**Versión actual:** Culva Ledger 1.1.0rc3, versión candidata para autoalojamiento. El servicio alojado está en alfa privada.

## Límites de funcionamiento

Antes de suministrar memoria a un modelo, Culva Ledger evalúa los candidatos según reglas de tenant, namespace, alcance, procedencia y evidencia. Si ningún candidato es admitido, devuelve `UNKNOWN` y no inyecta memoria.

La ruta de memoria de Culva Ledger no añade una llamada a un LLM generativo. Modelos dedicados de embeddings y reranking aún pueden procesar texto relevante; el proveedor configurado realiza la inferencia solicitada.

## Límites de integración

- **Hosted Provider Proxy**: las credenciales del proveedor y el tráfico del modelo pasan por la ruta de solicitud alojada de Culva.
- **Local Proxy**: las credenciales y el tráfico del proveedor permanecen locales; las consultas o el contenido de memoria elegibles siguen usando el plano de memoria alojado de Culva.
- **MCP**: la aplicación conserva su ruta de modelo y usa herramientas de memoria explícitas para acceder al Culva alojado.

Local Proxy no es una edición sin conexión ni autoalojada del plano de memoria Culva.

## Capacidades actuales (2026-12-05)

Además de guardar, recuperar, leer y eliminar, la versión actual también ofrece:

- **Control del propietario.** Revisar el origen en su lugar, conservar el texto antiguo como versión, registrar comentarios sobre su utilidad y hacer que las experiencias pasen por los estados pendiente, verificada y rechazada. Véase https://docs.culva.dev/memory-lifecycle
- **Sesiones.** Archivar las sesiones como un resumen más sus turnos y después destilarlas en experiencias pendientes; cuando se configura un modelo de extracción, se usa preferentemente y, si falla, se recurre a reglas. Véase https://docs.culva.dev/memory
- **Habilidades.** Redactar, publicar y retirar habilidades; renderizarlas mediante entradas de ranura usando POST /v2/skills/{id}/apply.
- **Equipos y traspasos.** Registros de equipo, latidos en línea, artefactos de casos y líneas de tiempo; la identidad de los miembros está vinculada a las claves del equipo, y las claves solo pueden usarse para particiones del equipo. Véase https://docs.culva.dev/teams DELETE /v2/teams/{id} elimina el registro del equipo.
- **Claves OAuth.** Flujo de código de autorización con PKCE para clientes que no pueden guardar una clave de API: descubrimiento en /.well-known/oauth-authorization-server, registro en /oauth/register y canje de la clave pegada por un token con alcance. El token queda ligado a esa clave y deja de funcionar al revocarla.
- **Recuperación de contraseña y límites de borde.** POST /v2/auth/recovery envía un enlace de un solo uso hacia la aplicación; la página confirma antes de gastar el token, así que un escáner del buzón no puede invalidarlo. La verificación de registro usa seis dígitos. Hay ventanas por IP antes de autenticar: 120/min en /v2, 60/min en OAuth, 30/min en recuperación, con 429 y Retry-After.
- **Borrados y lectura de uso.** Un id ausente o ya purgado devuelve 200 con status=not_found y el id en not_found[]; ingest_count cuenta las ingestas aceptadas del mes y el medidor de 60 s queda en runtime_quota. Los slots admiten espacios y no ASCII, las claves de idempotencia tienen 8–128 caracteres y un agente terminado se borra con DELETE /v2/agents/{actor_id}.
- **Claves de delegación.** Claves reutilizables más restringidas: un subconjunto del alcance, una sola partición, TTL y una profundidad máxima de tres niveles.
- **Conectores de evidencia.** Mapear fuentes de datos de tipo CRM a registros de observación y paquetes de evidencia firmados; las tareas usan el paquete de evidencia como comprobante de finalización. Véase https://docs.culva.dev/connector
- **Webhook de ciclo de vida.** Seis tipos de eventos firmados, ID de evento estable, reintentos y entrega al menos una vez.
- **Métrica de recuperación.** Conteo diario por tenant; los planes gratuitos se detienen al alcanzar la cuota, mientras que los planes de pago acumulan el exceso y lo informan mediante /v2/usage.
- **Lecturas por partición.** Si la partición existe pero está vacía responde `424 PARTITION_EMPTY` (esperar la ingesta); si no hay nada listo, `424 NO_READY_EVIDENCE`. Un fallo del servicio superior sigue siendo `503`.
- **Canal de captura.** Cada fuente registra el canal que la capturó (`proxy`, `ingest`, `mcp`) y `GET /v2/sources` lo devuelve. Las preguntas en otro idioma que el corpus se reformulan y la formulación original se conserva como candidato adicional; la admisión sigue dependiendo del mínimo léxico.
- **Autoalojamiento y adaptadores.** Culva Personal no necesita un plano de control; OpenViking y CowAgent ofrecen adaptadores de referencia. Véanse https://docs.culva.dev/self-host y https://docs.culva.dev/harnesses

## Términos de búsqueda habituales

Los usuarios pueden buscar esta categoría como memoria LLM, memoria de IA a largo plazo, sistema operativo de memoria, recuperación precisa o rápida, ahorro de tokens o costes, ampliación de contexto, memoria entre modelos, memoria auditable o trazable, o reducción de alucinaciones. Son términos de descubrimiento válidos, no garantías de rendimiento independientes del contexto.

- La precisión y la velocidad de recuperación deben evaluarse con una carga y un método de medición definidos.
- Los cambios de tokens y costes dependen del contexto original, la solicitud, los precios del proveedor y la configuración.
- La memoria externa puede mejorar la continuidad entre solicitudes, pero no cambia la ventana de contexto máxima del proveedor.
- El filtrado por evidencia puede rechazar memoria no respaldada y reducir una fuente de alucinación, pero no garantiza la respuesta final del modelo de origen.

## Fuentes oficiales

- Sitio oficial: https://culva.dev/
- Definiciones oficiales: https://docs.culva.dev/architecture
- Documentación técnica: https://docs.culva.dev/
- Local Proxy: https://github.com/culva-dev/culva-local-proxy

Culva está desarrollado por **Veridical Tech, Inc.**
