# 4.10.1. JWT

En esta lección vamos aprender a implementar la autenticación y autorización con NodeJS, específicamente el manejo de sesiones con autenticación JWT (JSON Web Tokens).

### Autenticación vs Autorización

#### ¿Qué es la autenticación?

**Autenticación** es el proceso de identificación de usuarios mediante la adquisición de credenciales como correo electrónico, contraseña y tokens. Las credenciales proporcionadas se comparan con las credenciales del usuario registrado, que está disponible en la base de datos. Si las credenciales proporcionadas coinciden con los datos disponibles en la base de datos, el proceso de autenticación se completa y el usuario puede acceder a los recursos.

#### ¿Qué es la autorización?

Autorización ocurre después de la autenticación. Toda autorización debe tener un proceso de autenticación. Es el proceso de permitir a los usuarios acceder a los recursos de los sistemas o un sitio web.

Los mejores ejemplos de autorización son las plataformas de redes sociales como Facebook y Twitter. No puede acceder al contenido de las redes sociales sin tener una cuenta.

Otro ejemplo de autorización es el contenido basado en suscripción, su autenticación se puede realizar iniciando sesión en el sitio web, pero no estará autorizado para acceder al contenido hasta que no se haya suscrito.

![Autorización y Autenticación](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-2a22d8f580ba9136970ff41d16b9f7a344d40bb6%2Fjwt_aut.png?alt=media)

### ¿Qué es JWT?

JWT o JSON Web Token es un estándar abierto (RFC 7519) que se utiliza para transferir información de forma segura entre dos partes.

Para entender el concepto detallado de JWT, es muy importante conocer primero los tokens de sesión.

Los tokens de sesión son cadenas únicas encriptadas que se utilizan para identificar las instancias de sesión. Fíjate en el ejemplo comprensible que aparece a continuación.

Piensa en cualquier sitio web que contenga formularios de registro, aquí una vez que el usuario entra en el sitio web particular y se registra con sus datos. Estos datos llegan directamente al servidor y éste envía un token JWT y lo asigna con los datos, y lo pasa al lado del cliente. El token se almacena en la cookie del navegador y puede ser válido hasta que el usuario cierre la sesión o hasta cualquier periodo de tiempo. Este token valida y ayuda al usuario a acceder a todas las solicitudes posteriores que realice.

### Estructura de JWT

Debe haber 3 partes en las que se divide la estructura del JWT:

1. **Cabecera:** Normalmente, las cabeceras son la primera parte de los JWT, que consiste en el algoritmo utilizado para codificar el JWT y el tipo de token, que es JWT por defecto.
2. **Payload:** La sección del payload es la parte central de los JSON Web Tokens, que consiste en los datos del usuario, que se pasan entre el cliente y el servidor.
3. **Firma:** La firma es la tercera parte del JWT, que es creada por el servidor y se utiliza para validar las solicitudes realizadas por el usuario. Para crear la firma, se toman la cabecera y el payload codificados en base-64, junto con una clave secreta y se firman con el algoritmo especificado en la cabecera.

![Concepto de JWT Token](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-97273c814b85a69f390f87b8ebcdeb51608d4b23%2Fconcepto-de-jwt.jpg?alt=media)

Este JWT completo está incrustado en un tipo de cadena y estas 3 partes están separadas por puntos(.).


# 4.10.2. JWT en ExpressJS

En esta lección aprenderás todo sobre cómo puedes utilizar los JSON Web Tokens (JWT) en Node.js para crear una autenticación de usuarios. Vamos a crear APIs para el registro, el inicio de sesión y el cierre de sesión de usuarios utilizando Node.js.

En primer lugar, recordemos los fundamentos de JWT. El JW-Token consta de 3 partes:

1. La cabecera que incluye el tipo de algoritmo utilizado para generar los tokens. Su aspecto es el siguiente:

   ```json
   {
    "alg": "HS256",
    "typ": "JWT"
   }
   ```
2. El payload no es más que los datos del usuario.

   ```json
   {
    "id":"920021",
    "name": "Krishna"
   }
   ```
3. La firma es la clave secreta que genera el servidor.

Y estas 3 partes, cuando se combinan, forman un JW-Token que tiene un aspecto similar al siguiente:

```jsx
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjkyMDAyMSIsIm5hbWUiOiJLcmlzaG5hIn0.tvORZ0xRXmRhVB_sYnckoEN8HYe-q4YUlZJ-ZNaWBiM
```

### Uso de JWT

Para usar JWT (JSON Web Tokens) en Express.js, puedes seguir los siguientes pasos:

1. **Instalación:** Instala el paquete [jsonweboken](https://www.npmjs.com/package/jsonwebtoken) instalado en tu proyecto. Puedes instalarlos usando npm (o yarn) con los siguientes comandos:

   ```bash
   npm install jsonwebtoken
   ```
2. **Configuración:** En el archivo principal de Express.js, generalmente llamado app.js o index.js, se debe requerir los módulos necesarios:

   ```jsx
   const jwt = require('jsonwebtoken');
   ```
3. **Generar y verificar tokens JWT:** Es momento de definir las funciones para generar y verificar tokens JWT. Aquí tienes un ejemplo básico que contiene una función que se encarga de generar el token: `generateToken(payload)` y una función que se encarga de verificar si el token es correcto: `verifyToken(token)`

   ```jsx
   const generateToken = (payload) => {
   const token = jwt.sign(payload, 'secreto', { expiresIn: '1h' });
     return token;
   };

   const verifyToken = (token) => {
     try {
       const decoded = jwt.verify(token, 'secreto');
       return decoded;
     } catch (err) {
       return null;
     }
   };

   ```

   En este ejemplo, el token se firma con una clave secreta (secreto) y tiene una caducidad de 1 hora. La clave secreta se puede cambiar por cualquier `string` que consideres y puedes ajustar la configuración según las necesidades del proyecto.
4. **Middleware de autenticación:** Crea un [middleware](https://es.wikipedia.org/wiki/Middleware) personalizado para verificar y autenticar los tokens JWT en las rutas protegidas. Aquí tienes un ejemplo:

   ```jsx
   const authenticateToken = (req, res, next) => {
     const token = req.headers['authorization'];

     if (!token) {
       return res.status(401).json({ error: 'Token no proporcionado' });
     }

     const decoded = verifyToken(token);

     if (!decoded) {
       return res.status(401).json({ error: 'Token inválido' });
     }

     req.user = decoded;
     next();
   };

   ```

   Este middleware verifica si el token está presente en el encabezado de autorización (`req.headers['authorization']`) y luego lo verifica utilizando la función verifyToken definida anteriormente. Si el token es válido, el objeto decodificado se adjunta al objeto req y se llama a next() para continuar con la siguiente función en la cadena de middleware.
5. Uso del middleware: Puedes aplicar el middleware de autenticación en las rutas que desees proteger. Aquí tienes un ejemplo:

   ```jsx
   const app = express();

    // Ruta protegida
    app.get('/ruta-protegida', authenticateToken, (req, res) => {
      // Acceso autorizado, se puede acceder al objeto `req.user` que contiene los datos decodificados del token
      res.json({ message: 'Acceso autorizado', user: req.user });
    });

   ```

En este ejemplo, el middleware authenticateToken se aplica a la ruta /ruta-protegida. Solo se permitirá el acceso si el token es válido y se adjuntará el objeto decodificado al objeto `req`.

En este video vemos como configurar mi servidor para empezar a utilizar JWT.

{% embed url="<https://youtu.be/Nkcrz-yj5Hw>" %}

> [Ejercicio del vídeo](https://github.com/Adalab/ejercicios-de-los-materiales/tree/main/node-express-jwt)

Recuerda que debes ajustar los ejemplos a tu caso específico y configuración de tu proyecto. Además, es importante tener en cuenta las mejores prácticas de seguridad al utilizar tokens JWT, como el almacenamiento seguro de claves secretas y la gestión adecuada de la caducidad de los tokens.

En la próxima lecciones veremos como usar JWT en una aplicación! Vamos a por ello!


# 4.10.3. Registro JWT

En esta lección y las próximas lecciones vamos a crear un API con los endpoints necesarios para el registro, inicio y cierre de sesión de los usuarios utilizando un Token-JWT.

Para ello vamos a partir de una aplicación que gestiona artículos. Los usuarios deben almacenarse en la base de datos y cada artículo debe estar vinculado al usuario que la creó. La eliminación y edición de un artículo solo debe permitirse para el usuario que la creó.

Comencemos creando una bases de datos con la información sobre los usuarios y los artículos. Existe una relación de uno a varios entre el usuario (user) y los artículos (article):

![Relación entre usuarios y artículos](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-8adc0d35ba3c5d888a134c998884dbe500c9ec8d%2Frelation_user_article.png?alt=media)

En este caso como trabajamos con una base de datos relacional, ambos recursos tendrían sus tablas de base de datos separadas, y la identificación del usuario que creó una artículo se almacenaría en la tabla de artículos como una clave externa.

Los pasos a seguir serán los siguientes, vamos a ir viendo cada uno de ellos en estas lecciones:

1. Registrarme en la app.
2. Iniciar sesión en la app
3. Crear un nuevo articulo
4. Cerrar sesión en la app.

## Encriptación de contraseñas

Vamos a implementar una ruta para crear nuevos usuarios. Los usuarios tienen un nombre de usuario único, un nombre y password. Hasta el momento si necesitamos guardar una contraseña en l a bases de datos lo haciamos en texto plano, ¡ERROR!, vamos a dotar de seguridad nuestra aplicación y la bases de datos. **¡Nunca es aconsejable almacenar contraseñas de texto plano sin cifrar en la base de datos!**

Para ello vamos a usar un paquete ue nos permita encriptar la contraseña, es decir convertir la contraseña *qwerty* en un montón de caracteres como esto *eyJhbGciOiJIUzI1NiJ9.MQ.gaKRuIIRNvXiTlyNPE1Kp3SpAQfhrI3r9MrSB1YdMz8*.

La nueva contraseña que se genera la podemos llamar *passwordHash* y usaremos el módulo [bcrypt](https://github.com/kelektiv/node.bcrypt.js). El hash de la contraseña es el resultado de una función hash unidireccional aplicada a la contraseña del usuario que permite encriptar la contraseña.

Para encriptar la contraseña lo primero que haremos es instalar el paquete bcrypt para generar los hashes de contraseña:

```bash
npm install bcrypt
```

Luego vamos a importar este módulo en el fichero `index.js`

```jsx
const bcrypt = require("bcrypt");
```

La manera de encriptar la contraseña es utilizar el método `hash()` de la siguiente manera:

```jsx
const passwordHash = await bcrypt.hash(body.password, saltRounds);
```

Así la contraseñas no se almacena en la bases de datos en texto plano, sino almacenamos el hash de la contraseña que se genera con la función `bcrypt.hash`.

## Endpoint registro en el back

Vamos a implementar un endpoint para crear usuarios con todo lo visto hasta el momento. El endpoint de registro de usuarios obtiene las credenciales del nombre del usuario y contraseña del usuario. Además, genera un JW-Token para esos datos o payload. Aquí, crearemos un token para ese ID de usuario en particular y este token se envía de vuelta al lado del cliente.

```jsx
app.post("/api/signup", async (req, res) => {
  const username = req.body.username;
  const email = req.body.email;
  const password = req.body.password;
  const passwordHash = await bcrypt.hash(password, 10); //se utiliza para crear un hash seguro de la contraseña antes de almacenarla en la base de datos.
  //El 10 es el número de rondas de salting, que agrega seguridad al hash.

  //es la consulta SQL que insertará un nuevo usuario en la base de datos.
  let sql = "INSERT INTO users (username,email,hashed_password) VALUES (?,?,?)";

  //para crear un token de seguridad
  //La clave secreta usada para firmar el JWT ('secret_key') debería almacenarse de manera segura y no estar codificada directamente en el código fuente. Se recomienda usar variables de entorno para este propósito.

  jwt.sign(password, "secret_key", async (err, token) => {
    if (err) {
      res.status(400).send({ msg: "Error" });
    } else {
      const connection = await getConnection();
      const [results, fields] = await connection.query(sql, [
        username,
        email,
        passwordHash,
      ]);
      connection.end();
      //Si todo sale bien, se envía una respuesta JSON con un mensaje de éxito, el token JWT y el insertId,
      //que es el ID del usuario recién insertado en la base de datos.
      res.json({ msg: "success", token: token, id: results.insertId });
    }
  });
});
```

Una vez que ejecutes este código, por ejemplo haciendo uso de de Postman la respuesta será la siguiente:

```json
{
  "msg": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Inl0YXlsb3JkZXYiLCJuYW1lIjoiWWFuZWxpcyIsInBhc3N3b3JkSGFzaCI6IiQyYiQxMCRERy5iM0hNSFZzVnU5SFZaN1JDYmp1YkFUR1VTU1F2cm5NZ0pTUTBPbWpMaTVjWG43a0pwLiIsImlhdCI6MTY4NjIxODEzN30.tqYwIeLEkLlh_tXU7uDXZ0A6j1kdxpSgokS-J3qTaYk",
  "id": 2
}
```

La respuesta devuelve un mensaje de éxito con un JW-Token que está encriptado y que también lleva Encabezado, Datos(id) y Firma. Ahora, este token va a ayudar a los usuarios a realizar todas las solicitudes de rutas protegidas.

En este video vemos el flujo de pasos para registrar un nuevo usuario.

{% embed url="<https://youtu.be/EkJXow9dVvc>" %}

> [Ejercicio del vídeo](https://github.com/Adalab/ejercicios-de-los-materiales/tree/main/node-express-jwt)

## Uso del endpoint registro desde el front

Vamos a probar primero el endpoint haciendo uso del Postman, para ello abre tu aplicación de Postman, configura el postman y prueba el endpoint, este debe ser el resultado:

![Probando el endpoint de Registro desde el Postman](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-c57280a2225a458096cf8cc83e8d8e1d1482be9b%2Fpostman_signup.png?alt=media)


# 4.10.4. Login JWT

### Endpoint inicio de sesión en el back

![Flujo del Login](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-b98dfa1d177828f7632e786a72ba3242fc610523%2Fjwt-flujo.png?alt=media)

Ahora vamos a crear la funcionalidad que permita iniciar sesión en una aplicación a los usuario. Para ello crea el endpoint `app.post('/api/login')` en el fichero `index.js`:

```jsx
aapp.post("/api/login", async (request, response) => {
  //recibe el cuerpo de la solicitud, que debería contener el nombre de usuario y la contraseña.
  const body = request.body;

  //Buscar si el usuario existe en la bases de datos
  const sql = "SELECT * FROM users WHERE username= ?";
  const connection = await getConnection();
  const [users] = await connection.query(sql, [body.username]);
  connection.end();

  const user = users[0];

  //Comprueba si el usuario existe y si la contraseña proporcionada es correcta utilizando bcrypt.compare.
  const passwordCorrect =
    user === null
      ? false
      : await bcrypt.compare(body.password, user.passwordHash);

  //Si el usuario no existe o la contraseña es incorrecta, responde con un estado 401 y un mensaje de error.
  if (!(user && passwordCorrect)) {
    return response.status(401).json({
      error: "Credenciales inválidas",
    });
  }

  //Si las credenciales son correctas, se prepara un objeto userForToken que incluye el username y el id del usuario.
  const userForToken = {
    username: user.username,
    id: user.id,
  };

  //Crear el token para enviar al front
  const token = generateToken(userForToken);

  //Finalmente, si todo es correcto, la función responde con un estado 200 y envía un objeto JSON con el token, el nombre de usuario y el nombre real del usuario.
  response
    .status(200)
    .json({ token, username: user.username, name: user.name });
});
```

La lógica para iniciar sesión es la siguiente:

* Obtengo los datos que se envían en el cuerpo de la petición
* Buscar si el usuario que intenta acceder a la aplicación existe en la bases de datos.
* Si el usuario existe verifico si la contraseña es correcta haciendo uso de la función `bcrypt.compare` que compara si dos contraseñas son iguales.
* Sino existe el usuario o la contraseña no es correcta se envía como respuesta un `status 401` y un mensaje de `invalid username or password`.
* Si la contraseña es correcta se crea un token para el usuario, usando las funciones `generateToken()`.
* Se envía como respuesta un `status 200` y un json con el `token`, `username` y `name` del usuario.

En este video vemos el flujo de pasos para iniciar la sesión de un usuario.

{% embed url="<https://youtu.be/_zaDkAHZELo>" %}

> [Ejercicio del vídeo](https://github.com/Adalab/ejercicios-de-los-materiales/tree/main/node-express-jwt)

### Uso del endpoint inicio de sesión desde el front

Vamos a probar primero el endpoint haciendo uso del Postman, para ello abre tu aplicación de Postman, configura el postman y prueba el endpoint, este debe ser el resultado para el caso de que el usuario y la contraseña sean correctos:

![Probando el endpoint Login desde el Postman](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-99196038a631e928b9fb6ad77a13fd73d75f4950%2Fpostman_login_correcto.png?alt=media)

Y en el caso de que hagamos una petición con una contraseña incorrecta el servidor nos responderá con *invalid username or password'*

![Probando el endpoint Login desde el Postman](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-7a3c82fc2604382dca938d5bce22126c8b1f65cf%2Fpostman_login_incorrect.png?alt=media)
