---
lead: Um modelo tight binding cabe em vinte linhas de código. Então por que usar um programa? Porque ele já errou por você: os sinais, as unidades, as fases. E porque cada um foi feito para uma pergunta diferente.
- escolher o programa pela pergunta
- escrever o seu próprio, para ter com o que conferir
- diferenciar modelo ajustado, DFTB e xTB
- mover um modelo de um programa a outro
---
## Primeiro, vinte linhas

Antes de instalar qualquer coisa, faça o grafeno à mão. Este programa dá as bandas em um ponto, e serve de juiz para todos os outros:

```
import numpy as np
t = -2.7                                   # eV
a = 2.46                                   # Å
a1 = a * np.array([1, 0])
a2 = a * np.array([0.5, np.sqrt(3) / 2])
def H(k):
    f = 1 + np.exp(-1j * k @ a1) + np.exp(-1j * k @ a2)
    return np.array([[0, t * f], [np.conj(t * f), 0]])
K = np.array([4 * np.pi / (3 * a), 0])
print(np.linalg.eigvalsh(H(np.zeros(2))))  # [-8.1  8.1]
print(np.linalg.eigvalsh(H(K)))            # [0  0]
```

Um programa de verdade tem de repetir esses números: $\pm8{,}1$ eV em $\Gamma$ e zero em K. Se não repetir, você entendeu mal alguma convenção dele, e é melhor descobrir aqui.

## Quem faz o quê

| programa | o que faz melhor | como se usa |
| --- | --- | --- |
| VelloTB | materiais de verdade com parâmetros publicados, do desenho ao artigo | navegador, sem instalar |
| PythTB | modelos e topologia: fases de Berry, números de Chern | Python |
| Kwant | transporte: ligue fios a um dispositivo e calcule a condutância | Python |
| WannierTools | topologia a partir de Wannier: arcos de Fermi, estados de superfície | arquivos de texto |
| KITE | bilhões de orbitais, com desordem | Python e C++ |
| DFTB+ | energia, forças e dinâmica, com parâmetros tirados da DFT | arquivos de texto |
| xTB | geometria de moléculas grandes, quase toda a tabela periódica | linha de comando |

Fontes: [@vellotb; @pythtb; @kwant2014; @wanniertools2018; @kite2020; @dftbplus2020; @gfn2]. Todos são abertos.

## Três coisas com o mesmo nome

"Tight binding" hoje quer dizer pelo menos três coisas, e a diferença importa na hora de acreditar em um número.

- **Modelo ajustado.** Os saltos vêm de bandas medidas ou calculadas ({ch:wannier}). Serve para bandas, luz e transporte do material em que foi ajustado. Não sabe a energia total.
- **DFTB.** As integrais são calculadas uma vez com DFT, guardadas em tabelas por par de elementos, e somadas a uma repulsão ajustada [@elstner1998]. Dá forças, e portanto geometria e dinâmica, umas cem vezes mais depressa que a DFT [@dftbweb]. Só serve para pares que têm tabela.
- **xTB.** Parâmetros por elemento, e não por par, escolhidos para acertar geometrias, vibrações e interações fracas de moléculas [@gfn2]. O gap que ele dá não é a sua qualidade.

:::steps Escolher em quatro perguntas
1. Você precisa de forças, para relaxar ou aquecer? Então DFTB+ ou xTB.
? Um modelo só de bandas não sabe onde os átomos querem ficar.
2. O sistema tem fios, contatos, ou não se repete? Kwant.
? Ele resolve o espalhamento sem montar uma célula enorme.
3. A pergunta é um número inteiro, uma fase, um estado de superfície? PythTB ou WannierTools.
? O primeiro para modelos de papel, o segundo para um material com funções de Wannier.
4. É um material ou uma nanoestrutura, e você quer bandas, luz, condutância e defeitos? VelloTB.
? Ele já traz os parâmetros, com o artigo de onde vieram.
:::

## Passar um modelo adiante

O formato comum é o `_hr.dat` do Wannier90: cada linha diz a célula vizinha, os dois orbitais e o salto, parte real e imaginária [@pizzi2020]. PythTB, WannierTools e VelloTB o leem. Para DFTB, o formato é o `.skf`.

:::care Onde os números se perdem
Quatro convenções mudam de programa a programa: o sinal de $t$; se a fase usa a posição do átomo ou só a da célula; a unidade do $\mathbf k$, em frações ou em Å⁻¹; e o fator 2 do spin. As bandas não mudam com a segunda, mas a curvatura de Berry ponto a ponto, sim.
:::

:::vello O mesmo teste na IDE
Abra **Novo > Grafeno**, aperte **Rodar**, e compare com as vinte linhas: $\pm8{,}1$ eV em $\Gamma$. Depois vá à aba **VelloScript**, em **Exemplos**, e rode **Gap e largura de fitas**: 18 fitas em poucos segundos, e as três famílias do capítulo {ch:ribbons-tubes} aparecem. A biblioteca é a mesma que o programa usa, com a tabela de conferência em [validation.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/validation.md) [@vellotbval].
:::

## Exercícios

1. Rode as vinte linhas em M, que fica em $(\pi/a)(1, 1/\sqrt3)$. O que dá?
2. Acrescente energia $+\Delta$ no primeiro átomo e $-\Delta$ no segundo. Quanto é o gap? Que material isso imita?
3. Você quer a condutância de um nanotubo com uma vacância. Cite dois programas da tabela que servem.

:::deep Respostas
1. $\pm2{,}7$ eV: em M, $|f| = 1$.
2. $2\Delta$, em K. Imita o nitreto de boro.
3. Kwant e VelloTB, que calculam a condutância de Landauer. O DFTB+ também faz transporte.
:::

## Teste o que ficou

:::quiz
? Um modelo de $p_z$ ajustado às bandas do grafeno pode dizer a posição de um átomo adsorvido?
- Sim, minimizando a energia das bandas | Falta a repulsão entre os átomos.
+ Não: ele não tem forças | Certo. Use DFT ou DFTB.
- Só com mais pontos k | Não é questão de malha.
? Dois programas dão as mesmas bandas e curvaturas de Berry diferentes em cada k. O mais provável é...
- um deles está errado | Antes disso, leia as convenções.
+ uma convenção de fase diferente | Isso. A soma sobre a zona deve coincidir.
- falta de convergência | O modelo é exato em cada k.
? Para que serve escrever as vinte linhas, se há programas prontos?
+ Para ter um resultado conhecido com que testar qualquer um | Sim.
- Para calcular mais depressa | Os programas são mais rápidos.
- Para não precisar citar ninguém | Cita-se sempre a fonte do método e dos parâmetros.
:::
