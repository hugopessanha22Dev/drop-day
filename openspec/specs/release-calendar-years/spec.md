# release-calendar-years Specification

## Purpose

Permite consultar o calendário de lançamentos de mais de um ano (2026 e 2027), com navegação entre anos e dados mantidos separadamente por ano.

## Requirements

### Requirement: Anos suportados
O sistema SHALL suportar os anos 2026 e 2027 e SHALL rejeitar qualquer outro ano.

#### Scenario: Ano suportado na página inicial
- **WHEN** o usuário abre a página inicial com `year=2027`
- **THEN** o calendário exibe os meses e lançamentos de 2027

#### Scenario: Ano não suportado
- **WHEN** o usuário abre a página inicial ou a API com `year=2030`
- **THEN** o sistema não exibe dados de 2030 e a API retorna erro de validação informando os anos válidos

### Requirement: Ano padrão
O sistema SHALL usar o ano corrente como ano padrão quando ele for suportado, e 2026 caso contrário.

#### Scenario: Sem parâmetro de ano
- **WHEN** o usuário abre a página inicial sem informar o ano
- **THEN** o calendário exibe o ano padrão

### Requirement: Seletor de ano
A tela principal SHALL oferecer um seletor para alternar entre os anos suportados.

#### Scenario: Troca de ano
- **WHEN** o usuário seleciona 2027 estando em 2026
- **THEN** o calendário exibe 2027, preservando as plataformas selecionadas

#### Scenario: Mês ao trocar de ano
- **WHEN** o usuário troca de ano
- **THEN** o calendário exibe janeiro do novo ano, ou o mês corrente se o novo ano for o corrente

### Requirement: Navegação preserva o ano
Todos os links de navegação SHALL manter o ano selecionado.

#### Scenario: Mês anterior e próximo
- **WHEN** o usuário navega entre meses em 2027
- **THEN** o ano permanece 2027 e a navegação respeita janeiro e dezembro desse ano

#### Scenario: Página de dia
- **WHEN** o usuário abre um dia de 2027 e volta ao calendário
- **THEN** o calendário exibe o mês e o ano desse dia

### Requirement: Datas válidas por ano
A página de dia SHALL aceitar apenas datas válidas dentro de um ano suportado.

#### Scenario: Data de 2027
- **WHEN** o usuário abre `/dia/2027-03-15`
- **THEN** a página exibe os lançamentos desse dia

#### Scenario: Data inválida ou fora dos anos suportados
- **WHEN** o usuário abre `/dia/2028-01-10` ou `/dia/2027-02-30`
- **THEN** o sistema responde com página não encontrada

### Requirement: API de lançamentos por ano
A API de lançamentos SHALL aceitar o parâmetro `year` e retornar apenas jogos daquele ano.

#### Scenario: Consulta de 2027
- **WHEN** um cliente consulta a API com `year=2027&month=3`
- **THEN** a resposta contém apenas jogos lançados em março de 2027

#### Scenario: Ano omitido
- **WHEN** um cliente consulta a API sem `year`
- **THEN** a API usa o ano padrão

### Requirement: Dados isolados por ano
O sistema SHALL manter os lançamentos de cada ano sem que atualizar um ano altere os dados do outro.

#### Scenario: Atualização de 2027
- **WHEN** os lançamentos de 2027 são atualizados
- **THEN** os lançamentos de 2026 permanecem intactos

#### Scenario: Cache existente de 2026
- **WHEN** o sistema inicia com dados de 2026 já armazenados
- **THEN** esses dados continuam disponíveis sem nova busca na fonte externa

### Requirement: Atualização periódica de 2027
O job de atualização SHALL manter os lançamentos de 2027 atualizados, priorizando o ano e o mês correntes.

#### Scenario: Carga inicial de 2027
- **WHEN** o job de atualização inicia
- **THEN** os meses de 2027 são buscados e armazenados, além dos de 2026

### Requirement: Mês sem lançamentos
O calendário SHALL exibir uma mensagem informativa quando o mês selecionado não tiver lançamentos.

#### Scenario: Mês de 2027 ainda vazio
- **WHEN** o usuário abre um mês de 2027 sem jogos datados
- **THEN** o calendário exibe a grade do mês e a mensagem de que não há lançamentos
