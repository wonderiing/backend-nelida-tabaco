<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## API de Backend — Cuestionario de Tamizaje Pulmonar

### Endpoint principal
- **Método**: `POST`
- **Ruta**: `/screenings`
- **Descripción**: Recibe un envío de cuestionario, valida, guarda y responde con un resumen.

### Request Body (payload)
El frontend debe enviar un objeto con esta estructura (campos opcionales marcados como “opcional”):

```json
{
  "submittedAt": "2025-11-10T15:20:30.000Z",
  "clientVersion": "web-1.0.0",
  "identificacion": {
    "nombre": "María López",
    "sexo": "F",
    "fechaNacimiento": "1980-05-10",
    "telefono": "5544332211",
    "email": "maria@example.com",
    "cp": "01234",
    "medico": "Dr. Pérez"
  },
  "respuestas": {
    "nombre": "María López",
    "sexo": "F",
    "fechaNacimiento": "1980-05-10",
    "edad": 44,
    "telefono": "5544332211",
    "email": "maria@example.com",
    "cp": "01234",
    "medico": "Dr. Pérez",

    "fumaOFumo": true,
    "aniosFumando": 25,
    "cigsPorDia": 15,

    "expBiomasa": true,
    "aniosBiomasa": 8,
    "horasPorDiaBiomasa": 3,

    "familiarCaPulmon": false,
    "tosTresMeses": false,
    "tosConSangre": false,
    "perdidaPesoInexplicable": false,
    "expoRadon": false
  },
  "resultados": {
    "packYears": 18.75,
    "indiceExposicion": 24,
    "tabaquismoByIT": false,
    "tabaquismoByYears": true,
    "biomasaCumple": false,
    "requiresScreening": true,
    "tabaquismoCumple": true
  },
  "pack_years": 18.75,
  "exposicion_ib": 24,
  "tabaquismo_cumple": true
}
```

#### Reglas de validación
- `submittedAt`: ISO8601 válido.
- `clientVersion`: string no vacío.
- `identificacion`:
  - `nombre`: string.
  - `sexo`: enum `"F" | "M" | "Otro" | ""`.
  - `fechaNacimiento`: ISO8601 (opcional).
  - `telefono`, `email`, `cp`, `medico`: opcionales; `email` con formato válido.
- `respuestas`:
  - `edad`: entero 0–120.
  - `fumaOFumo`, `expBiomasa` y todas las banderas: boolean.
  - `aniosFumando`: entero 0–80.
  - `cigsPorDia`: entero 0–100.
  - `aniosBiomasa`: entero 0–80.
  - `horasPorDiaBiomasa`: entero 0–24.
- `resultados`:
  - `packYears`, `indiceExposicion`: number.
  - `tabaquismoByIT`, `tabaquismoByYears`, `biomasaCumple`, `requiresScreening`, `tabaquismoCumple`: boolean.
- Derivados: `pack_years`, `exposicion_ib`: number; `tabaquismo_cumple`: boolean.

### Respuesta 200
```json
{
  "ok": true,
  "id": "a1b2c3d4",
  "submittedAt": "2025-11-10T15:20:30.000Z",
  "requiresScreening": true
}
```

### Errores
- `400 Bad Request`: validación fallida.
- `500 Internal Server Error`: error inesperado.

Ejemplo `400`:
```json
{
  "statusCode": 400,
  "message": [
    "respuestas.edad must not be greater than 120",
    "identificacion.email must be an email"
  ],
  "error": "Bad Request"
}
```

### Seguridad
- CORS habilitado. Configurable con la variable `CORS_ORIGINS` (lista separada por comas). Si no se define, el origen permitido es `*` (todos).

### Ejemplo de `curl`
```bash
curl -X POST http://localhost:3000/screenings \
  -H "Content-Type: application/json" \
  -d '{ "...": "payload mostrado arriba" }'
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
