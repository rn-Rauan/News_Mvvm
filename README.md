🗞️ MVVM News

Aplicativo mobile desenvolvido em React Native com Expo que exibe um feed de notícias em tempo real usando a News API.
O projeto segue o padrão de arquitetura MVVM (Model–View–ViewModel) proposto nas aulas de Programação para Dispositivos Móveis (PDM).

🚀 Funcionalidades

Tela de login simulada

Feed de notícias com título, imagem e fonte

Busca por palavra-chave

Atualização com pull-to-refresh

Tela de detalhes da notícia

Indicador de carregamento e tratamento de erros

🧩 Tecnologias

React Native (Expo)

TypeScript

React Navigation (Stack Navigator)

News API

Arquitetura MVVM (Model / ViewModel / View)

⚙️ Como executar

Instale as dependências:

npm install
# ou
yarn install


Adicione sua chave da News API em src/config/index.ts:

export const NEWS_API_KEY = "SUA_CHAVE_AQUI";


Inicie o app:

npx expo start


Faça login com:

Email: user@example.com
Senha: password

Autor

Desenvolvido por Rauan
Disciplina: Programação para Dispositivos Móveis (PDM)
Ano: 2025