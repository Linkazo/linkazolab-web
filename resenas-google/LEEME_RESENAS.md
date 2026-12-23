# Buzón de reseñas de Linkazo Lab

## Activarlo (una sola vez, en el ordenador)

1. Entra en https://sheets.new y ponle de nombre «Reseñas Linkazo Lab».
2. Menú **Extensiones > Apps Script**. Borra lo que haya y pega todo el contenido de `Codigo.gs`. Guarda.
3. Arriba, elige la función **preparar** y pulsa **Ejecutar**. Google pide permiso: elige tu cuenta. Si avisa de que la app no está verificada, es porque el script es tuyo: **Configuración avanzada > Ir a (tu proyecto)** y permite.
4. **Implementar > Nueva implementación**, tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona** (no «cualquier persona con cuenta de Google»)
5. Copia la dirección que termina en `/exec` y ponla en `js/config.js`, en `resenas`.

## El día a día

- **Al entregar un pedido:** copia su código (LKZ-XXXXX, viene en el mensaje de WhatsApp) en la pestaña «Códigos», con el nombre del cliente. Si no pidió por la web: menú **Linkazo Lab > Crear código nuevo** y se lo das.
- **Cuando llega una reseña:** recibes un correo. Mírala en la pestaña «Reseñas» y marca **Publicar**. Sale en la web en unos 5 minutos.
- **Quitar una reseña:** desmarca **Publicar**. Para borrarla del todo, borra la fila y su foto de Drive.
- **Contestar:** escribe en la columna «Tu respuesta» y sale debajo de la reseña.

Cada código sirve una vez. Para que alguien pueda repetir, borra la fecha de «Usado el».

Si cambias `Codigo.gs`: **Implementar > Gestionar implementaciones > editar > Nueva versión** (así la dirección no cambia).
