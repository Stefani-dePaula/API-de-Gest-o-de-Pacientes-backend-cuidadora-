# Sistema de Gestão de Pacientes e Atendimentos

## 📌 Problema Identificado

A partir da análise do cenário apresentado, foi possível perceber que a cuidadora enfrenta dificuldades na organização das informações dos pacientes. Os dados ficam espalhados em anotações, mensagens e memória, o que dificulta o acompanhamento da rotina e do histórico de atendimentos.

Além disso, há perda de tempo na busca por informações e dificuldade em fornecer atualizações claras para os familiares.

---

## 💡 Solução Proposta

Para resolver esse problema, foi desenvolvida uma API backend capaz de centralizar todas as informações dos pacientes e seus atendimentos em um único sistema.

A solução permite registrar pacientes, armazenar atendimentos e consultar o histórico de cada pessoa de forma rápida e organizada.

---

## ⚙️ Como o Sistema Funciona

O sistema foi desenvolvido utilizando Node.js, Express e SQLite.

Ele possui duas entidades principais:

* Pacientes: onde são armazenadas informações como nome, idade e condição de saúde.
* Atendimentos: onde são registrados os acompanhamentos realizados com cada paciente.

Cada paciente pode ter vários atendimentos, permitindo acompanhar sua evolução ao longo do tempo.

As principais funcionalidades são:

* Cadastro de pacientes
* Listagem de pacientes
* Registro de atendimentos
* Visualização de todos os atendimentos
* Consulta de histórico por paciente

---

## 🧠 Decisões Tomadas

A escolha do SQLite foi feita por ser um banco de dados leve e simples de utilizar, ideal para projetos pequenos.

A separação entre pacientes e atendimentos foi importante para manter os dados organizados e permitir o relacionamento entre eles.

Também foi utilizada uma junção (JOIN) no banco de dados para exibir o nome do paciente junto aos atendimentos, facilitando a leitura das informações.

---

## 📊 Representação da Estrutura

Paciente → vários atendimentos

Exemplo:

Paciente 1
├── Atendimento 1
├── Atendimento 2
└── Atendimento 3

---

##  Conclusão

A solução desenvolvida permite organizar de forma eficiente as informações da cuidadora, reduzindo o tempo gasto na busca de dados e melhorando o acompanhamento dos pacientes.

Dessa forma, o sistema contribui diretamente para um atendimento mais organizado e de melhor qualidade.
