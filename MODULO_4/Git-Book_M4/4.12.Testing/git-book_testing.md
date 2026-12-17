# 4.12.1 Testing en NodeJS

En Node.js, hay varias formas de realizar pruebas para garantizar la calidad de tu código. Aquí os contamos algunas de las principales herramientas y enfoques que puedes utilizar para realizar pruebas en Node.js.

1. **Mocha:** Mocha es un popular marco de pruebas para Node.js que proporciona una sintaxis fácil de usar y permite realizar pruebas tanto síncronas como asíncronas. Puedes instalar Mocha mediante npm y escribir tus pruebas utilizando la sintaxis de aserciones o combinando Mocha con bibliotecas de aserciones como Chai o Should.
2. **Jest:** Jest es otro marco de pruebas muy popular que se utiliza ampliamente tanto en Node.js como en entornos de desarrollo de front-end. Jest proporciona una gran cantidad de características útiles, como ejecución paralela de pruebas, capturas de instantáneas (snapshots) para componentes de interfaz de usuario, simulación de funciones y mucho más.
3. **Supertest:** Supertest es una biblioteca que te permite realizar pruebas de API REST en Node.js. Puedes usar Supertest junto con Mocha o Jest para enviar solicitudes HTTP a tu aplicación y realizar aserciones sobre las respuestas recibidas.
4. **Mocking y stubbing:** En Node.js, puedes usar bibliotecas como Sinon.js para crear objetos simulados (mocks) y funciones falsas (stubs) para aislar las dependencias y probar unidades de código de forma aislada. Estas herramientas son especialmente útiles cuando necesitas simular llamadas a API externas, bases de datos u otros servicios para garantizar pruebas consistentes y predecibles.
5. **Cobertura de código:** Es importante medir la cobertura de código de tus pruebas para asegurarte de que estás probando todas las partes importantes de tu aplicación. Puedes utilizar herramientas como Istanbul o nyc para generar informes de cobertura de código y verificar qué partes de tu código no están siendo probadas adecuadamente.

Estas son solo algunas de las herramientas y enfoques comunes para realizar pruebas en Node.js. La elección de las herramientas depende de las necesidades del proyecto y preferencias personales. Recuerda que las pruebas son una parte esencial del desarrollo de software y te ayudarán a detectar errores y garantizar la calidad de tu código.


# 4.12.2 Testing con Jest

Como hemos visto hay muchas bibliotecas de prueba diferentes o ejecutores de prueba disponibles para JavaScript. En este curso utilizaremos la biblioteca de prueba desarrollada y utilizada internamente por Facebook llamada [Jest](https://jestjs.io/es-ES/), que se asemeja al rey anterior de las bibliotecas de prueba de JavaScript Mocha.

Puedes acceder a la documentación de Jest [aquí](https://jestjs.io/es-ES/docs/getting-started).

### Instalación y configuración

1. Dado que las pruebas solo se ejecutan durante el desarrollo de nuestra aplicación, instalaremos **Jest** como una dependencia de desarrollo con el comando:

   ```bash
   npm install --save-dev jest
   ```
2. Define el npm script test para ejecutar pruebas con Jest en el `package.json` especificando un nuevo comando `"test": "jest --verbose"` , le agregamos la opción `--verbose` para obtener los detalles de los errores que se producen:

   ```json
     //...
     "scripts": {
       "start": "node index.js",
       "dev": "nodemon index.js",
       "test": "jest --verbose"
       },
   //...
   ```
3. **Jest** requiere que se especifique que el entorno de ejecución es Node. Esto se puede hacer agregando lo siguiente al final de `package.json`:

   ```json
   {
    //...
    "jest": {
      "testEnvironment": "node"
    }
   }
   ```

   > Nota Alternativamente, Jest puede buscar un archivo de configuración con el nombre predeterminado jest.config.js, donde podemos definir el entorno de ejecución así: `jsx module.exports = { testEnvironment: 'node', };`
4. Crea un directorio separado para las pruebas llamado tests y dentro podrás programar las pruebas necesarias.

   ![](https://2908775143-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FFeL5m4e6ES4PMjY0BYJw%2Fuploads%2Fgit-blob-474d4722df58b46024c0adbbdeb07b60a404ba81%2Ftesting_estructura_ficheros.png?alt=media)
5. Ahora vamos a probar a realizar un prueba y empecemos escribiendo una prueba para una función hipotética que suma dos números. Primero, crea un archivo `suma.js` dentro de `src`:

   ```jsx
    function suma(a, b) {
      return a + b;
    }
    module.exports = suma;
   ```
6. Luego, crea un archivo llamado `suma.test.js` dentro de la carperta `test`. Este contendrá nuestra prueba actual:

   ```jsx
   const suma = require('./suma');

   test('sumar 1 + 2 es igual a 3', () => {
     expect(suma(1, 2)).toBe(3);
   });
   ```
7. Finalmente, ejecuta `npm test` y Jest imprimirá en la pantalla este mensaje:

   ```bash
   PASS  ./suma.test.js
   ✓ sumar 1 + 2 es igual a 3 (5ms)
   ```

¡Acabas de escribir tu primera prueba usando Jest!

Esta prueba usa expect y toBe para probar que dos valores son exactamente idénticos. Para aprender sobre otras cosas que Jest puede probar, mira en la documentación [Usando Matchers](https://jestjs.io/es-ES/docs/using-matchers).


# 4.12.3 Testing el backend

Ahora comenzaremos a escribir pruebas para el backend. Cuando estemos programando backend tenemos varias opciones:

* Si el backend contiene lógica complicada se pueden programar pruebas unitarias para las funcionalidades.
* En caso de que el backend no contiene ninguna lógica complicada, no tiene sentido escribir pruebas unitarias para él.

En esta lección tomaremos la decisión de probar toda una aplicación a través de su API REST, de modo que la base de datos también esté incluida. Este tipo de prueba, en la que se prueban varios componentes del sistema como un grupo, se denomina prueba de integración.

> Nota: En algunas situaciones, puede ser beneficioso implementar algunas de las pruebas de backend simulando la base de datos en lugar de usar una base de datos real.

### Entorno de prueba

La convención en Node es definir el modo de ejecución de la aplicación con la variable de entorno `NODE_ENV`. Es una práctica común definir modos separados para desarrollo y prueba.

A continuación, cambiemos los scripts en nuestro `package.json` para que cuando se ejecuten las pruebas, `NODE_ENV` obtenga el valor test:

```json
{
  // ...
  "scripts": {
    "start": "NODE_ENV=production node src/index.js",
    "dev": "NODE_ENV=development nodemon src/index.js",
    "test": "NODE_ENV=test jest --verbose --runInBand"
  },
  // ...
}
```

También agregamos la opción `runInBand` al script npm que ejecuta las pruebas; esto evitará que Jest ejecute pruebas en paralelo. Especificamos el modo de la aplicación para que sea development en el script npm run dev que usa nodemon. También especificamos que el comando predeterminado npm start definirá el modo como production.

**EN WINDOWS** Hay un pequeño problema en la forma en que hemos especificado el modo de la aplicación en nuestros scripts: no funcionará en Windows. Podemos corregir esto instalando el paquete cross-env como una dependencia de desarrollo con el comando:

```bash
npm install --save-dev cross-env
```

Entonces podemos lograr la compatibilidad multiplataforma utilizando la biblioteca cross-env en nuestros scripts npm definidos en `package.json`:

```json
{
  // ...
  "scripts": {
    "start": "cross-env NODE_ENV=production node index.js",
    "dev": "cross-env NODE_ENV=development nodemon index.js",
    // ...
    "test": "cross-env NODE_ENV=test jest --verbose --runInBand",
  },
  // ...
}
```

Ahora podemos modificar la forma en que se ejecuta nuestra aplicación en diferentes modos. Como ejemplo de esto, podríamos definir la aplicación para usar una base de datos de prueba separada cuando esté ejecutando pruebas. No complicaremos las cosas y en su lugar continuaremos usando la misma base de datos de MySQL.

### supertest

Usemos el paquete supertest para ayudarnos a escribir nuestras pruebas para probar la implementación de un API. Para ello imagina que continuamos con el API que hemos utilizado durante clases que devuelve un listado de `users`.

1. En el proyecto instala el paquete de **supertest** como una dependencia de desarrollo:

   ```bash
   npm install --save-dev supertest
   ```
2. Crea un fichero `tests/user_api.test.js` y escribe la primera prueba:

   ```jsx
   const mysql = require('mysql2/promise');
   const supertest = require('supertest')
   const app = require('../src/index.js')

   const api = supertest(app)

   test('users are returned as json', async () => {
     await api
       .get('/users')
       .expect(200)
       .expect('Content-Type', 'application/json')
   }, 1000000)
   ```

   * La prueba importa la aplicación Express del módulo app.js y la envuelve con la función supertest en un objeto llamado superagent. Este objeto se asigna a la variable api y las pruebas pueden usarlo para realizar solicitudes HTTP al backend.
   * LA prueba realiza una solicitud HTTP GET a la URL `users` y verifica que se responda a la solicitud con el código de estado `200`. La prueba también verifica que el encabezado `Content-Type` se establece en `application/json`, lo que indica que los datos están en el formato deseado.
   * El tercer parámetro de la prueba establece el tiempo de espera en 100.000 ms. Es posible que un tiempo de espera prolongado no sea lo que se desea para pruebas de rendimiento o la velocidad, pero está bien para nuestras pruebas de ejemplo.
3. El comando `npm test` ejecuta todas las pruebas de la aplicación. Cuando escribimos pruebas, generalmente es aconsejable ejecutar solo una o dos pruebas. Jest ofrece algunas formas diferentes de lograr esto, una de las cuales es el método only. Si las pruebas se escriben en muchos archivos, este método no es excelente.

   Una mejor opción es especificar las pruebas que deben ejecutarse como parámetro del comando npm test. El siguiente comando solo ejecuta las pruebas que se encuentran en el archivo tests/ users\_api.test.js:

   ```bash
   npm test -- tests/users_api.test.js
   ```

Otras opciones para ejecutar un test especifico podría ser:

* La opción -t se puede utilizar para ejecutar pruebas con un nombre específico.

  ```bash
  npm test -- -t 'users are returned as json'
  ```
* El parámetro proporcionado puede hacer referencia al nombre de la prueba o al bloque de descripción. El parámetro también puede contener solo una parte del nombre. El siguiente comando ejecutará todas las pruebas que contengan `user` en su nombre:

  ```bash
  npm test -- -t 'user'
  ```

### Ejercicios

1. Partiendo del API de `users` que hemos estado trabajando en clases, haz un test para probar la operación de agregar un nuevo usuario. Escribamos una prueba que agregue un nuevo usuario y verifique que la cantidad de usuarios devueltas por la API aumenta y que el usuario recién agregado esté en la lista.

   ```jsx
   test('a valid user can be added', async () => {
     //completa el código
   })
   ```
2. Continuando con el ejercicio anterior haz un test que verifique que un usuario sin contenido no se guardará en la base de datos.

   ```jsx
    test('user without content is not added', async () => {
      //completa el código
    })
   ```
