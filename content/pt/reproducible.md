---
lead: A pessoa que mais vai precisar refazer o seu cálculo é você, daqui a seis meses, com um revisor esperando. Ela não lembra de nada. Tudo neste capítulo é um favor para ela.
- organizar uma pasta que se explica
- usar git com cinco comandos
- publicar dados com um DOI
- escrever o que outra pessoa precisa para refazer
---
## O tamanho do problema

Em 2016 a revista *Nature* perguntou a cerca de 1500 cientistas se já tinham tentado, sem sucesso, repetir um experimento. A maioria disse que sim [@baker2016]. Em cálculo deveria ser fácil: o computador não tem dias ruins. Não é, porque o artigo diz "usamos PBE", e não diz a versão, o pseudopotencial, a malha e o arquivo.

## Uma pasta que se explica

Estas regras vêm de dois guias curtos, escritos por gente que já perdeu dados [@sandve2013; @wilson2017]:

```
fitas/
LEIAME.md         a pergunta, quem fez, como refazer
dados/brutos/     o que o programa deu, nunca editado
dados/limpos/     tabelas feitas pelos scripts
scripts/          01_calcular, 02_tabelar, 03_figuras
figuras/          geradas, nunca retocadas à mão
texto/
```

1. **O dado bruto é sagrado.** Nenhum programa escreve em cima dele.
2. **Cada número do artigo sai de um script.** Nada de copiar da tela para a planilha.
3. **Nomes que se ordenam:** `2026-12-31_agnr13_e+02.csv`, e não `final_agora_vai2.csv`.
4. **Sorteou? Guarde a semente.**

## O caderno

Um arquivo de texto, uma entrada por dia, quatro linhas: o que tentei, o que esperava, o que deu, o que farei amanhã. A segunda linha é a mais importante. Escrita antes, ela transforma um número estranho em uma descoberta ou em um erro. Escrita depois, não vale nada.

## Git em cinco comandos

O **git** guarda fotografias da sua pasta, com data e um recado. Dá para voltar a qualquer uma.

```
git init                              # uma vez, na pasta
git add scripts LEIAME.md             # o que entra na foto
git commit -m "malha 12 convergida"   # tira a foto
git log --oneline                     # lista as fotos
git push                              # manda uma cópia ao GitHub
# só na primeira vez, antes do push: ligue a pasta ao repositório criado no site
git remote add origin URL && git push -u origin HEAD
```

Uma foto por ideia, com um recado que diga **por quê**. Arquivos enormes ficam fora, em um repositório de dados. Senhas e chaves nunca entram: o que foi para o GitHub uma vez deve ser tratado como público.

## Publicar os dados

Em 2016, um grupo grande resumiu o que dados precisam para servir a outros: poder ser **achados**, **acessados**, **combinados** e **reusados**. Em inglês as iniciais dão FAIR [@wilkinson2016]. Na prática:

:::steps Do repositório ao DOI
1. Escolha formatos abertos: CSV, JSON, CIF, texto.
? Um arquivo que só abre em um programa pago morre com ele.
2. Escreva no LEIAME o que é cada coluna, com unidade.
? "gap" em eV? direto ou o menor? em que k?
3. Ponha uma licença.
? Sem ela, ninguém pode reusar, mesmo que você queira.
4. Deposite no **Zenodo** e cite o DOI no artigo.
? É mantido pelo CERN, gratuito, aceita 50 GB por registro, e o arquivo publicado não muda mais: uma correção vira versão nova [@zenodo].
:::

:::vello O arquivo do projeto é o método
Na IDE, **Projeto > Salvar em YAML** guarda estrutura, modelo, malha e estudos em um texto de poucas linhas. Ponha esse arquivo no repositório e cite a versão que aparece em **Ajuda**. Quem abrir o arquivo refaz a sua conta com um botão. Programas em VelloScript vão junto, na pasta de scripts [@vellotb].
:::

## A seção de métodos que funciona

Teste simples: um colega refaz o primeiro ponto do gráfico só com o que está escrito? Para DFT isso pede programa e versão, funcional, pseudopotencial com nome de arquivo, corte, malha, smearing com largura, critério de forças, célula e vácuo. Para tight binding: orbitais, parâmetros com a fonte, alcance, lei com a distância, o que foi desprezado.

## Exercícios

1. Abra uma pasta sua de um ano atrás. Você conseguiria refazer a figura principal hoje? O que falta?
2. Peça a um colega para refazer o seu primeiro cálculo só com o LEIAME. Anote cada pergunta que ele fizer.

## Teste o que ficou

:::quiz
? Você achou um valor errado em um dado bruto. O que fazer?
- Corrigir no arquivo | Ninguém saberá que houve correção.
+ Deixar o arquivo, e excluir o ponto no script, com um comentário dizendo por quê | Certo.
- Apagar o arquivo | Nunca.
? "Os dados estão disponíveis mediante pedido aos autores." Isso é reprodutível?
- Sim, basta pedir | Autores mudam de e-mail, de emprego e de assunto.
+ Pouco: um DOI não depende de ninguém responder | Isso.
- Só em experimento | Vale para cálculo também.
? Qual recado de commit ajuda mais?
- "mudanças" | Quais?
- "versão final" | Não será.
+ "vácuo de 10 para 15 Å: gap mudou 4 meV" | Sim. O quê, por quê e quanto.
:::
