# DropDay API

REST API independente em Spring Boot 3, Java 21 e PostgreSQL. O servico usa as tabelas existentes do Prisma em modo `validate` e nao executa migrations.

## Executar

Com o banco do Docker em execucao:

```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21"
mvn spring-boot:run
```

Configuracao opcional:

- `SPRING_DATASOURCE_URL`: URL JDBC do PostgreSQL
- `DATABASE_USERNAME`: usuario do banco, padrao `dropday`
- `DATABASE_PASSWORD`: senha do banco, padrao `dropday`
- `SERVER_PORT`: porta HTTP, padrao `8080`
- `FRONTEND_URL`: origem do Next.js, padrao `http://localhost:3000`

## Endpoints

- `GET /api/games?page=0&size=20`
- `GET /api/games?from=2026-08-01&to=2026-08-31`
- `GET /api/games/{id}`
- `GET /actuator/health`
- `GET /swagger-ui.html`
- `GET /v3/api-docs`

Testes e build:

```powershell
mvn clean verify
```