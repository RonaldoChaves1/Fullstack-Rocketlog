# 🚚 Rocket Log / Delivery API

Este projeto foi desenvolvido com o objetivo de praticar a criação de uma **API RESTful profissional para gestão de encomendas e entregas**, utilizando **Node.js, TypeScript, Express e Prisma ORM**, com foco em autenticação via JWT, controle de acesso baseado em cargos (*RBAC - Role-Based Access Control*), testes automatizados e rastreamento de entregas com histórico de logs.

A aplicação simula um ecossistema completo de logísticas e entregas, permitindo o cadastro de usuários (clientes e vendedores), a criação e despacho de encomendas, a atualização progressiva do status da entrega e o registro de histórico de ocorrências (*delivery logs*).


## 🚀 Conteúdos abordados

Durante o desenvolvimento deste projeto, foram trabalhados os seguintes conceitos:

- Autenticação e Autorização segura utilizando **JWT (JSON Web Token)** e validação por *Middleware* (`ensure-authenticated`)
- Controle de acesso baseado em permissões e perfis de usuário (`verifyUserAuthorization`)
- Modelagem, relacionamentos e migrations de banco de dados relacional com **Prisma ORM**
- Arquitetura de testes automatizados e de integração utilizando **Jest** e **Supertest**
- Gerenciamento do ciclo de vida e status de encomendas (`PENDING`, `SHIPPED`, `DELIVERED`)
- Histórico de rastreabilidade de entregas com registro de ocorrências/logs
- Validação e tratamento centralizado de erros com **Zod** e classe customizada `AppError`
- Containerização do ambiente de banco de dados com **Docker** e **Docker Compose**


## 🛠️ Tecnologias utilizadas

- Node.js & TypeScript  
- Express.js  
- Prisma ORM (Com PostgreSQL / SQLite)  
- JWT (jsonwebtoken) & bcryptjs  
- Zod (Validação de dados e variáveis de ambiente)  
- Jest & Supertest (Testes automatizados e de integração)  
- Docker & Docker Compose  


## 📌 Rotas disponíveis

### 🔑 Autenticação (`/sessions`)

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| ![POST](https://img.shields.io/badge/POST-0277BD?style=for-the-badge&logoColor=white) | `http://localhost:3333/sessions` | Autentica o usuário e retorna o Token JWT |

---

### 👤 Usuários (`/users`)

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| ![POST](https://img.shields.io/badge/POST-0277BD?style=for-the-badge&logoColor=white) | `http://localhost:3333/users` | Cadastra um novo usuário no sistema |

---

### 📦 Entregas & Encomendas (`/deliveries`)

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| ![GET](https://img.shields.io/badge/GET-2E7D32?style=for-the-badge&logoColor=white) | `http://localhost:3333/deliveries` | Lista todas as encomendas cadastradas (Requer autenticação) |
| ![POST](https://img.shields.io/badge/POST-0277BD?style=for-the-badge&logoColor=white) | `http://localhost:3333/deliveries` | Cadastra uma nova encomenda para entrega |
| ![PATCH](https://img.shields.io/badge/PATCH-7B1FA2?style=for-the-badge&logoColor=white) | `http://localhost:3333/deliveries/:id/status` | Atualiza o status da encomenda (ex: `IN_TRANSIT`, `DELIVERED`) |

---

### 📜 Histórico e Logs de Entrega (`/delivery-logs`)

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| ![GET](https://img.shields.io/badge/GET-2E7D32?style=for-the-badge&logoColor=white) | `http://localhost:3333/delivery-logs/:delivery_id/show` | Exibe o histórico e logs de ocorrências de uma entrega |
| ![POST](https://img.shields.io/badge/POST-0277BD?style=for-the-badge&logoColor=white) | `http://localhost:3333/delivery-logs` | Registra uma nova ocorrência/log para uma entrega |


## 📦 Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/RonaldoChaves1/Fullstack-Rocketlog

# Acesse a pasta do projeto
cd Fullstack-Rocketlog

# Instale as dependências
npm install

# Suba os containers do banco de dados (se utilizar Docker)
docker-compose up -d

# Execute as migrations do Prisma
npx prisma migrate dev

# Execute a aplicação em modo de desenvolvimento
npm run dev
```

## 🧪 Como rodar os testes

```bash
# Executa a suíte de testes automatizados com Jest
npm test
```