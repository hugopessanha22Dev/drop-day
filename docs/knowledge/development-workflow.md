# Fluxo de Desenvolvimento

## Comandos na raiz

```powershell
npm install --prefix front-end
npm run db:up
npm run dev
npm run lint
npm run build
```

Para a API:

```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21"
Set-Location back-end
mvn clean verify
mvn spring-boot:run
```

## Regras de mudanca

- Mudancas no React devem ficar em `front-end/` e manter os contratos Next existentes.
- Mudancas na API Java devem atualizar controller, service, DTO, Swagger e testes quando aplicavel.
- SQL e migrations devem respeitar o schema Prisma e os indices existentes.
- Depois de qualquer mudanca, executar `npm run graphify:update` na raiz.