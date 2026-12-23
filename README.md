# Ilha Grande · Nuestro viaje

Sitio estático para organizar el viaje de Lara, Tainá, Du y Sergio.

## Abrir localmente

Abre `index.html` en un navegador. No necesita instalación. Las fotos y fuentes necesitan conexión a internet.

Cada persona selecciona su perfil, marca sus opciones y pulsa **Guardar respuesta**. La tabla **Respuestas del grupo** muestra paseos, comidas y momentos del 29 al 3. El 29 es la llegada y el 3 la salida.

Sin conexión configurada, el guardado y la comparación funcionan en ese navegador. Se conservan las preferencias y notas de la versión previa, pero las fechas que se podían crear libremente quedan en el registro anterior y no pasan al nuevo calendario.

## Activar guardado compartido

1. En un proyecto de Supabase, ejecuta `supabase.sql` desde SQL Editor.
2. Copia la URL del proyecto y la clave **publishable** a `config.js`. No uses una clave secreta o `service_role` en el sitio.
3. Desde SQL Editor, consulta los códigos con `select name, access_code from ilha_grande_private.profiles order by name;`. Envía a cada persona su código en privado. El código permite editar solo ese perfil y consultar las respuestas de los cuatro.
4. Una vez publicado el sitio, cada persona abre el mismo enlace, elige su nombre y escribe su código. Las respuestas guardadas en modo local quedan en el navegador donde se registraron. La exportación JSON sigue disponible como copia opcional.

## Publicar en GitHub Pages

Sube la rama `main` a `viajes-brasil`. En **Settings → Pages**, selecciona **Deploy from a branch → main → / (root)**. La URL aparecerá en la sección **Pages** cuando termine el despliegue.
## Fuentes

Los recorridos son propuestas orientativas; confirma clima, senderos, horarios, acceso y precios antes del viaje. Información sobre [T01](https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t01-circuito-na-vila-do-abraao/), [T10](https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t10-abraao-pouso/), [Lagoa Azul](https://www.ilhagrande.com.br/atrativos/passeios/lagoa-azul-partindo-de-abraao/) y [mapa de senderos](https://www.ilhagrande.com.br/maps/atividades/mapa-caminhadas-trilhas-A4.pdf). Fotos alojadas en Wikimedia Commons: [vista de la isla](https://commons.wikimedia.org/wiki/File:View_Ilha_Grande.JPG), [Abraão](https://commons.wikimedia.org/wiki/File:IlhaGrande-Abraao3.jpg), [Lopes Mendes](https://commons.wikimedia.org/wiki/File:Lopesmendes.jpg), [Lagoa Azul](https://commons.wikimedia.org/wiki/File:Lagoa_Azul,_Ilha_Grande.jpg), [Lagoa Azul y barco](https://commons.wikimedia.org/wiki/File:Lagoa_Azul_e_Barco.jpg), [Lopes Mendes](https://commons.wikimedia.org/wiki/File:IlhaGrande-LopesMendes1.jpg). Consulta cada ficha para autor y licencia.
