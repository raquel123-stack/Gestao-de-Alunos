# Sistema de Gestão de Alunos

Este sistema é uma plataforma de cadastro de alunos, com ele é possível registrar o nome, a idade, a turma e suas duas notas principais para ver a média do aluno e verificar sua situação (Aprovado e Reprovado).

## Integrantes do projeto

Raquel Rosa da Vitória: raquel123-stack
Joyce Laurenço Dias da Silva: joycedias160-creato

## Tecnologias Utilizadas

HTML5
CSS
JavaScript

## Funcionalidades

 - **Cadastro de Alunos:** Adicionar nome, idade, turma e registrar suas duas notas principais para tirar a média.
 - **Cálculo Automático:** Calcula a mpedia e define a situação (Aprovado ou Reprovado).
 - **Validação:** Impede o cadastro de nomes duplicados na mesma turma.
 - **Resumo Geral:** Tabela para visualização do resultado e contadores em tempo real de total de alunos, aprovados e reprovados.
 - **Exclusão:** Remoção individual de registro da tabela.

## Como usar

1. Baixe ou clone este repositório em sua máquina.
2. Abra a pasta do projeto.
3. Dê um duplo clique no arquivo `index.html` para abrir no seu navegador.
4. Após abrir, preencha todos os campos para cadastrar um estudante.
5. Aperte no botão `Enviar` e veja a tabela com os dados registrados.

## Casos

 - **Caso não preencha algum campo:** Uma mensagem de aviso vermelha aparecerá avisando no que errou e o campo receberá foco para que possa preencher novamente.
 - **Caso queira limpar o formulário:** Aperte no botão `Limpar` para limpar todos os campos.
 - **Caso escreva um nome duplicado:** Se o nome já foi registrado uma vez na tabela e for da mesma turma, o sistema avisa com uma mensagem e não registra o nome novamente.

## Regras de cálculo

O cálculo é efetuado com números de 0 a 10, se a média das notas for maior que 7.0, o aluno está aprovado, caso contrário está reprovado.

## Estrutura dos arquivos

index.html
script.js
style.css
README.md

## O que cada integrante fez

Raquel: Responsável pelo JavaScript e escrever o README, além de corrigir os arquivos e organizar no GitHub.
Joyce: Responsável pelo HTML5 e CSS, além de organizar os arquivos para mandar no GitHub.


