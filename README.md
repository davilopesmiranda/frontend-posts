Frontend - Projeto de Posts com Cadastro

Este é o frontend da aplicação de Posts, desenvolvido em React + TypeScript. Além das funcionalidades de CRUD de posts, o projeto agora inclui cadastro e login de usuários, integrando com a API REST construída em Spring Boot.

🚀 Tecnologias utilizadas

React (biblioteca principal)

TypeScript (tipagem estática)

Axios (requisições HTTP)

React Router DOM (navegação entre páginas)

CSS (estilização customizada)

📂 Estrutura de pastas

src/
 ├── assets/
 │    └── services/   # Serviços de integração com a API (postService, authService)
 │    └── context/    # Contexto de autenticação (authContext)
 ├── components/      # Componentes reutilizáveis (Navbar, etc.)
 ├── pages/           # Páginas principais (PostList, PostDetails, CreatePost, Login, Signup)
 ├── types/           # Tipos TypeScript (ex.: Post, User)
 ├── App.tsx          # Configuração de rotas
 └── index.tsx        # Ponto de entrada

⚙️ Funcionalidades

Listar posts: exibe todos os posts cadastrados.

Criar post: formulário para adicionar um novo post.

Editar post: permite alterar título e conteúdo de um post existente.

Deletar post: remove um post da lista.

Cadastro de usuário: formulário para criar uma nova conta.

Login de usuário: autenticação com email e senha, salvando token JWT.

Proteção de rotas: apenas usuários logados podem acessar páginas restritas.

🔧 Configuração e execução

Clone este repositório:

git clone <url-do-repo>

Instale as dependências:

npm install

Execute o projeto:

npm run dev

Acesse no navegador:

http://localhost:5173

📡 Integração com o backend

O frontend consome a API REST em http://localhost:8080.

Endpoints principais:

GET /posts → lista posts

GET /posts/{id} → busca post por ID

POST /posts → cria novo post

PUT /posts/{id} → atualiza post

DELETE /posts/{id} → remove post

POST /auth/signup → cadastro de usuário

POST /auth/login → login de usuário

🎨 Estilização

Inputs e textareas possuem largura e altura padronizadas.

Botões seguem cores consistentes (verde para salvar/criar, vermelho para deletar).

Formulários de login e cadastro centralizados com bordas arredondadas.

📌 Melhorias futuras

Adicionar feedback visual com react-toastify.

Implementar paginação na lista de posts.

Criar layout responsivo para dispositivos móveis.

Exibir nome do usuário logado na Navbar.

👨‍💻 Autor

Desenvolvido por Davi.