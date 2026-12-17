# 4.11.1. Peticiones con JWT

Hasta el momento hemos visto como crear los endpoints en el backend de registro, de inicio de sesión para usuarios de una aplicación. Esto nos van a permitir restringir el uso de algunas funcionalidades solo a los usuarios que se encuentren logueados.

Imagina que un usuario quiere acceder a la información personal de su cuenta de una aplicación, solo podrá acceder a la misma si antes ha iniciado sesión en la app. ¿Y cómo se que ha iniciado sesión? Si te fijas en la lección anterior el endpoint de `/login` nos devuelve un token que podemos almacenar en nuestra aplicación cliente para saber si esta logueado o no,

### Enviar el Token desde el front al back

Hay varias formas de enviar el token desde la aplicación de front al servidor, o sea desde el navegador. En nuestro caso usaremos el encabezado Authorization. El encabezado también indica qué esquema de autenticación se utiliza. Esto puede ser necesario si el servidor ofrece varias formas de autenticación.

El esquema Bearer de JWT se adapta a nuestras necesidades. En la práctica, esto significa que si el token es, por ejemplo, la cadena *eyJhbGciOiJIUzI1NiIsInR5c2VybmFtZSI6Im1sdXVra2FpIiwiaW*, el encabezado de autorización tendrá el valor:

```
Bearer eyJhbGciOiJIUzI1NiIsInR5c2VybmFtZSI6Im1sdXVra2FpIiwiaW
```

En nuestro caso para el curso solo enviaremos el token sin la palabra Bearer, pero es interesante que conozcan que existen varias formas de autenticación.

### Verificar si el token ha llegado

Podemos usar la función de middleware `authenticateToken` para verificar el token que se envía desde el lado del cliente al lado del servidor. Esta función de middleware nos ayudará a verificar el token que se pasa del lado del cliente al lado del servidor en cada solicitud de ruta protegida. Y podemos utilizar este middleware en nuestra API simplemente añadiéndolo como parámetro entre los puntos finales de la API y la función de devolución de llamada.

```jsx
app.post('/ruta/protegida' , authenticateToken , (req,res) => {
   res.send('You are Authorized!')
})
```

Este es el truco para enviar la respuesta. Si solicitas esta API desde Postman, seguramente dará un error – 403 No autorizado. Esa es la razón por la que utilizamos un middleware dentro de la API. Ahora, para trabajar con esta ruta protegida, tienes que establecer las cabeceras dentro de Postman o enviarlas en la petición.

> Nota: Para establecer las cabeceras, ve a la opción de cabeceras, añade una clave ‘authorization’ con el valor del `<token>` . Comprueba la siguiente imagen.

![Cabeceras en el Postman](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-f72dbb0fec3723479cdbce68dedceec0fd41c6b6%2Fpostman_enviar_token.png?alt=media)

### Ruta protegida: GET/articles

Vamos a probar a realizar una ruta protegida por ejemplo para obtener todos los artículos del usuario autenticado:

```jsx
app.get("/articles", authenticateToken, async (req, res) => {

    let sql = "SELECT * FROM article WHERE user_id = ?";
    const connection = await getConnection();
    const [articles, fields] = await connection.query(sql, [req.user.id]);
    connection.end();

    const response = {
        articles: articles,
    };
    res.json(response);
});
```

En este video vemos como crear peticiones que necesitan un token para ejecutarse.

{% embed url="<https://youtu.be/pRcxk9CN0IA>" %}

> [Ejercicio del vídeo](https://github.com/Adalab/ejercicios-de-los-materiales/tree/main/node-express-jwt)

Para probar esta ruta debemos primero iniciar sesión en el postman, tomar el token que nos ha generado y ponerlo en la cabecera de la petición dentro de "Authorization" y entonces obtendrás los artículos del usuario logueado:

![Probando el endpoint Articles desde el Postman](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-94b3758ec465610de7ef20aa94ced9c726c4db31%2Fpostman_get_articles.png?alt=media)
