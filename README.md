# Ilha Grande · Nuestro viaje

Sitio estático para organizar el viaje de Lara, Tainá, Du y Sergio.

## Abrir localmente

Abre `index.html` en un navegador. No necesita instalación. Las fotos y fuentes necesitan conexión a internet.

Cada persona selecciona su perfil, marca sus opciones y pulsa **Guardar respuesta**. La tabla **Respuestas del grupo** muestra paseos, comidas y momentos del 29 al 3. El 29 es la llegada y el 3 la salida.

Sin conexión configurada, el guardado y la comparación funcionan en ese navegador. Se conservan las preferencias y notas de la versión previa, pero las fechas que se podían crear libremente quedan en el registro anterior y no pasan al nuevo calendario.

## Activar guardado compartido

1. En un proyecto de Supabase, ejecuta `supabase.sql` desde SQL Editor.
2. Copia la URL del proyecto y la clave **publishable** a `config.js`. No uses una clave secreta o `service_role` en el sitio.
3. Desde SQL Editor, consulta el código del grupo con `select access_code from ilha_grande_private.group_access;`. Compártelo en privado. Cualquier persona con el código puede elegir un perfil, editar sus respuestas y consultar las del grupo.
4. Una vez publicado el sitio, cada persona abre el mismo enlace, elige su nombre y escribe el código del grupo. Las respuestas guardadas en modo local quedan en el navegador donde se registraron. La exportación JSON sigue disponible como copia opcional.

## Publicar en GitHub Pages

Sube la rama `main` a `viajes-brasil`. En **Settings → Pages**, selecciona **Deploy from a branch → main → / (root)**. La URL aparecerá en la sección **Pages** cuando termine el despliegue.
## Fuentes

Los recorridos son propuestas orientativas; confirma clima, senderos, horarios, acceso y precios antes del viaje. Información sobre [T01](https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t01-circuito-na-vila-do-abraao/), [T10](https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t10-abraao-pouso/), [Lagoa Azul](https://www.ilhagrande.com.br/atrativos/passeios/lagoa-azul-partindo-de-abraao/) y [mapa de senderos](https://www.ilhagrande.com.br/maps/atividades/mapa-caminhadas-trilhas-A4.pdf). Fotos alojadas en Wikimedia Commons: [vista de la isla](https://commons.wikimedia.org/wiki/File:View_Ilha_Grande.JPG), [Abraão](https://commons.wikimedia.org/wiki/File:IlhaGrande-Abraao3.jpg), [Lopes Mendes](https://commons.wikimedia.org/wiki/File:Lopesmendes.jpg), [Lagoa Azul](https://commons.wikimedia.org/wiki/File:Lagoa_Azul,_Ilha_Grande.jpg), [Lagoa Azul y barco](https://commons.wikimedia.org/wiki/File:Lagoa_Azul_e_Barco.jpg), [Lopes Mendes](https://commons.wikimedia.org/wiki/File:IlhaGrande-LopesMendes1.jpg). Consulta cada ficha para autor y licencia.


Los mapas usan teselas de [OpenStreetMap](https://www.openstreetmap.org/copyright). Los trazados a pie se derivaron de su red de senderos (T1, T10, T11 y Trilha Abraãozinho) y el tramo en barco a Pouso de su ruta de ferri cartografiada. Los datos derivados se atribuyen a los colaboradores de OpenStreetMap y están disponibles en `map-data.js` bajo ODbL. Los paseos en barco que dependen del operador muestran solo paradas probables. Consulta también las referencias de cada paseo.

Fotos de los nuevos paseos: [Cachoeira da Feiticeira](https://commons.wikimedia.org/wiki/File:Cachoeira_da_Feiticeira_-_Ilha_Grande.JPG), Misstetei, CC BY-SA 3.0; [Ilhas Botinas](https://commons.wikimedia.org/wiki/File:Ilha_Botinas_(32200318795).jpg), Diogo Rodrigues Gonçalves, CC BY 2.0. Las fotos se muestran recortadas en las tarjetas. La foto de Lagoa Azul ilustra una parada del paseo de la gruta.

La foto de [Praia do Aventureiro](https://commons.wikimedia.org/wiki/File:Praia_do_Aventureiro_em_Ilha_Grande.jpg) es de Paulodcwiki, CC BY-SA 3.0. Se muestra recortada en la tarjeta. La foto de la tarjeta de Guaxuma ilustra la ensenada de Abraão.

Para cambiar el acceso temporalmente, usa `update ilha_grande_private.group_access set require_code = true where singleton;` en Supabase y cambia `requireGroupCode` a `true` en `config.js`. Con ambos valores en `false`, las respuestas y la edición de perfiles están abiertas a quien tenga el enlace.
