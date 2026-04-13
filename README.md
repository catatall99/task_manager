# Gerenciador de Tarefas com Flask

Este projeto implementa uma API RESTful para gerenciamento de tarefas utilizando o framework Flask em Python, com um banco de dados SQLite e uma interface de usuário simples em HTML, CSS e JavaScript.

## Requisitos

Para rodar este projeto, você precisará ter instalado:

* Python 3.x
* pip (gerenciador de pacotes do Python)

## Instalação

Siga os passos abaixo para configurar e rodar o projeto:

1. Clone este repositório (ou baixe os arquivos):

   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd task_manager
   ```

2. Crie um ambiente virtual (recomendado):

   ```bash
   python3 -m venv venv
   source venv/bin/activate  # No Windows: .\venv\Scripts\activate
   ```

3. Instale as dependências:

   ```bash
   pip install Flask Flask-SQLAlchemy
   ```

## Como Rodar

1. Certifique-se de que seu ambiente virtual está ativado.
2. Execute o arquivo `run.py`:

   ```bash
   python run.py
   ```

3. Abra seu navegador e acesse `http://127.0.0.1:5000/` para ver a interface do usuário.

## Estrutura do Projeto

O projeto segue o padrão arquitetural MVC (Model-View-Controller):

```
task_manager/
├── app/
│   ├── __init__.py         # Inicialização da aplicação Flask e SQLAlchemy
│   ├── controllers/
│   │   └── task_controller.py  # Lógica de negócio e rotas da API
│   ├── models/
│   │   └── task.py           # Definição do modelo de dados da Tarefa
│   └── views/              # (Não utilizado diretamente, mas mantido para estrutura MVC)
├── static/
│   ├── css/
│   │   └── style.css       # Estilos CSS para o front-end
│   └── js/
│       └── main.js         # Lógica JavaScript para interagir com a API
├── templates/
│   └── index.html          # Template HTML principal do front-end
├── config.py               # Configurações da aplicação (ex: URI do banco de dados)
└── run.py                  # Ponto de entrada da aplicação
```

## Endpoints da API

A API oferece os seguintes endpoints para gerenciamento de tarefas:

| Método HTTP | Endpoint          | Descrição                                  | Corpo da Requisição (JSON)             | Resposta (JSON)                                    |
|-------------|-------------------|--------------------------------------------|----------------------------------------|----------------------------------------------------|
| `GET`       | `/api/tasks`      | Lista todas as tarefas.                    | N/A                                    | `[ { "id": 1, "title": "...", ... } ]`          |
| `POST`      | `/api/tasks`      | Cria uma nova tarefa.                      | `{"title": "string", "description": "string", "status": "string"}` | `{"id": 1, "title": "...", ... }` (201 Created) |
| `GET`       | `/api/tasks/<id>` | Retorna uma tarefa específica por ID.      | N/A                                    | `{"id": 1, "title": "...", ... }`              |
| `PUT`       | `/api/tasks/<id>` | Atualiza uma tarefa existente por ID.      | `{"title": "string", "description": "string", "status": "string"}` | `{"id": 1, "title": "...", ... }`              |
| `DELETE`    | `/api/tasks/<id>` | Deleta uma tarefa específica por ID.       | N/A                                    | `{"message": "Tarefa deletada com sucesso"}` (200 OK) |

### Validação

*   **POST /api/tasks**: O campo `title` é obrigatório. Se não for fornecido, a API retornará um erro 400.

## Funcionalidades do Front-end

O front-end simples permite:

*   Visualizar todas as tarefas existentes.
*   Adicionar novas tarefas (título e descrição).
*   Marcar tarefas como 
concluídas/pendentes.
*   Excluir tarefas.

## Tecnologias Utilizadas

*   **Backend**: Python, Flask, Flask-SQLAlchemy, SQLite
*   **Frontend**: HTML5, CSS3, JavaScript (Vanilla JS)

## Contribuição

Sinta-se à vontade para contribuir com melhorias, correções de bugs ou novas funcionalidades. Abra uma *issue* ou envie um *pull request*.

## Licença

Este projeto está licenciado sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.
