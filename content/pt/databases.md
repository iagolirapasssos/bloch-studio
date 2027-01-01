---
lead: Antes de calcular um material, descubra quem já o mediu, quem já o calculou e o que eles guardaram. Os bancos de dados abertos mudaram o começo de uma pesquisa: a estrutura que levava um mês para achar agora leva um minuto. E trouxeram um erro novo, o de confiar sem ler a etiqueta.
- achar a estrutura de um material e julgar se ela serve
- ler energia acima do casco
- saber que erro cada banco carrega
- baixar dados com um programa, e não com o mouse
---
## Medido ou calculado?

Esta é a primeira pergunta, e a mais esquecida.

| banco | o que guarda | origem |
| --- | --- | --- |
| COD | mais de 500 mil estruturas publicadas, em domínio público | medido |
| Materials Project | estrutura, energia, bandas, elasticidade | DFT, PBE |
| OQMD | energias de formação e diagramas de fase | DFT, PBE |
| C2DB | materiais de uma camada | DFT |

Fontes: [@cod2012; @codweb; @mp2013; @mpfaq; @oqmd2015; @haastrup2018].

O próprio Materials Project avisa: a PBE subestima os gaps de modo sistemático, e as redes saem de 1 a 3% maiores que as medidas na maioria dos cristais, com mais erro entre as camadas dos materiais lamelares [@mpfaq]. O dado não está errado. Ele responde a outra pergunta.

## Ler uma estrutura

Um arquivo CIF traz a célula, o grupo espacial, as posições e, se for medido, como foi medido. Antes de usar, confira:

1. **Temperatura e pressão** da medida. O material pode ter outra fase no seu caso.
2. **Ocupação parcial.** Um sítio com 0,5 Fe e 0,5 Co é uma média, e um cálculo comum de DFT pede átomos inteiros. Monte uma célula maior com os dois, ou use um método próprio para misturas, como o do cristal virtual.
3. **Hidrogênios.** Os raios X quase não os veem, e às vezes eles faltam no arquivo ({ch:diffraction}).
4. **Distâncias.** Dois átomos a 0,8 Å são um erro de leitura do arquivo.

O **VESTA** mostra tudo isso em 3D, e também densidades de carga. É gratuito para uso não comercial [@vesta2011; @vestaweb].

## O casco convexo

Você inventou um material. Ele existe? Comparar com os elementos puros não basta. Ele precisa ganhar de **qualquer mistura** dos compostos vizinhos:

:::eq formation

:::sim hull

Com o candidato em −0,16 eV por átomo ele perde para a mistura de A₃B e AB por 73 meV. Desça o controle e veja a linha quebrar quando ele passa a ganhar.

Estar acima do casco não é sentença. Em 2016, Wenhao Sun e colegas olharam 29 902 fases que **já foram feitas**: metade delas é metaestável, com mediana de 15 meV por átomo acima do casco, e uma em cada dez passa de 67 [@sun2016]. O diamante é uma delas.

:::care Dois milhões de materiais novos
Em 2023, um modelo de aprendizado apontou 2,2 milhões de estruturas abaixo do casco conhecido, das quais 736 já tinham sido feitas por outros grupos [@gnome2023]. Cheetham e Seshadri examinaram a lista e encontraram pouco que fosse ao mesmo tempo novo, plausível e útil [@cheetham2024]. Uma previsão de estabilidade a 0 K é o começo de um material. O fim é alguém fazê-lo.
:::

## Pedir com um programa

Clicar serve para um material. Para cem, use um programa, e guarde-o: ele é a lista exata do que você pediu.

```
from ase.build import bulk
from ase.io import write
si = bulk("Si", "diamond", a=5.431, cubic=True)
write("si.cif", si)
print(si.get_all_distances(mic=True)[0].round(3))   # 2.352 Å
```

O **ASE** cria e converte estruturas [@ase2017]. O **pymatgen** acha simetrias, monta diagramas de fase e conversa com o Materials Project [@pymatgen2013]. E o **OPTIMADE** é um acordo entre os bancos: a mesma pergunta, escrita uma vez, vale para todos [@optimade2021].

:::steps Do banco ao seu cálculo
1. Ache o material nos dois tipos de banco, medido e calculado.
? Se as redes diferirem mais de 3%, desconfie: outra fase, ou um erro. A exceção é a distância entre camadas de um material lamelar, que a PBE erra muito.
2. Anote o identificador, a data e a versão do banco.
? Os bancos são recalculados. O número de hoje pode mudar.
3. Relaxe com o **seu** funcional antes de qualquer outra conta.
? A rede de outro funcional chega tensionada no seu.
4. Cite o banco **e** o artigo original da estrutura.
? Quem fez o cristal merece o crédito.
:::

:::vello Abrir um CIF
Em **Estrutura > Arquivos**, abra o CIF, o POSCAR ou o XYZ que você baixou. A régua mede qualquer distância ou ângulo em 3D, e serve para a conferência da lista acima. Veja se há um modelo publicado para o par de elementos. Se não houver, **Hückel estendido** trabalha com 62 elementos, e dá um primeiro palpite [@vellotb].
:::

## Exercícios

1. Na tela, até onde A₂B precisa descer para ficar no casco? Faça a conta com A₃B (−0,18 em 1/4) e AB (−0,34 em 1/2).
2. Um banco dá gap 0 para o germânio. O medido é 0,66 eV a 300 K. Quem errou?
3. Você quer isolantes transparentes entre 10 mil materiais. Como usar um banco cujo gap sai baixo?

:::deep Respostas
1. Em 1/3, a linha vale $-0{,}18 - 0{,}16/3 = -0{,}233$ eV por átomo.
2. Ninguém: a PBE fecha o gap do germânio. O banco informa o que a PBE dá.
3. Peça um corte folgado, como gap de PBE acima de 1,5 eV, e recalcule só os que sobrarem com um híbrido.
:::

## Teste o que ficou

:::quiz
? Um composto tem energia de formação de −0,5 eV por átomo. Ele é estável?
- Sim, porque é negativa | Ela só diz que ele ganha dos elementos puros.
+ Não dá para saber sem os compostos vizinhos | Certo.
- Não, teria de passar de −1 | Não existe esse limite.
? O candidato está 20 meV por átomo acima do casco. O que dizer?
- Que não existe | Metade dos materiais conhecidos está acima dele.
- Que é estável | Não pelo cálculo.
+ Que pode ser feito, e que o erro da DFT é do mesmo tamanho | Isso.
? Qual informação não pode faltar ao citar um dado de banco?
+ O identificador, a data, o método e a fonte original | Sim.
- Uma captura de tela | Ninguém consegue refazer a partir dela.
- Só o nome do banco | São milhões de entradas.
:::
