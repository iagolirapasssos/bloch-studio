---
lead: Este é o capítulo para ler com o terminal aberto. Dois arquivos de texto, dois comandos e dez segundos dão as bandas do silício. O resto do capítulo é o que separa quem apertou o botão de quem sabe o que saiu.
- escrever a entrada de um cálculo autoconsistente e de um de bandas
- ler a saída e saber que linhas importam
- extrair o gap com um programa curto e conferi-lo
- repetir a comparação no navegador, com o VelloTB
---
## O que instalar

O **Quantum ESPRESSO** é um conjunto de programas livres de ondas planas, mantido por uma comunidade internacional [@qe2009; @qe2017]. No Linux ele vem nos repositórios da distribuição. O **PySCF** é uma biblioteca de Python para moléculas e cristais, com orbitais localizados [@pyscf2020].

```bash
sudo apt install quantum-espresso     # Debian, Ubuntu, Mint
python3 -m venv dft && . dft/bin/activate && pip install pyscf
```

No Ubuntu 24.04, o pacote 6.7 tem um defeito e para com `buffer overflow detected`. A culpa não é da sua entrada: use uma versão mais nova do programa. Se o `venv` faltar, instale o pacote `python3-venv`.

Falta um arquivo: o pseudopotencial. Baixe `Si.pz-vbc.UPF` na [tabela antiga do Quantum ESPRESSO](https://pseudopotentials.quantum-espresso.org/legacy_tables/original-qe-pp-library/si) e ponha-o em uma pasta `pseudo` [@qepseudo]. Ele é velho e simples, ótimo para aprender. Para pesquisa, use as bibliotecas testadas do capítulo {ch:plane-waves}.

## Primeiro arquivo: a densidade

Salve como `si.scf.in`:

```text
&control
  calculation = 'scf'
  prefix      = 'si'
  outdir      = './tmp'
  pseudo_dir  = './pseudo'
/
&system
  ibrav     = 2
  celldm(1) = 10.2076
  nat       = 2
  ntyp      = 1
  ecutwfc   = 40
/
&electrons
  conv_thr = 1e-9
/
ATOMIC_SPECIES
  Si 28.0855 Si.pz-vbc.UPF
ATOMIC_POSITIONS alat
  Si 0.00 0.00 0.00
  Si 0.25 0.25 0.25
K_POINTS automatic
  8 8 8  0 0 0
```

Cada linha é uma decisão que você já sabe tomar:

| Linha | O que decide | Onde aprendeu |
| --- | --- | --- |
| `ibrav = 2` | rede cúbica de face centrada | {ch:lattices} |
| `celldm(1)` | $a$ em raios de Bohr: o mínimo da curva de energia em LDA | {ch:relaxation} |
| `ecutwfc` | quantas ondas planas, em Ry | {ch:plane-waves} |
| `conv_thr` | quando o ciclo para | {ch:kohn-sham} |
| `K_POINTS` | a malha, com ou sem deslocamento | {ch:convergence} |

O funcional não aparece: ele vem escrito no pseudopotencial. Não há `ecutrho` nem smearing, e o programa usa então o padrão: quatro vezes o corte, certo para este tipo de pseudopotencial, e ocupações fixas, certas para um isolante [@qeinput].

```bash
pw.x -in si.scf.in > si.scf.out
grep -E '^!|highest|convergence has' si.scf.out
```

```text
     highest occupied level (ev):     6.2066
!    total energy              =     -15.85297004 Ry
     convergence has been achieved in   7 iterations
```

:::care Leia antes de comemorar
A linha com `!` só aparece quando o ciclo converge. Sem ela, qualquer número do arquivo é provisório. Confira ainda o número de elétrons, os avisos no meio do texto e se a simetria encontrada é a que você esperava.
:::

## Segundo arquivo: as bandas

Com a densidade pronta, o potencial está fixo. Basta resolver a equação uma vez em cada ponto $\mathbf k$ de um caminho. Copie o arquivo como `si.bands.in` e troque três trechos:

```text
&control
  calculation = 'bands'
  verbosity   = 'high'
  ...
&system
  nbnd      = 8
  ...
K_POINTS crystal_b
4
  0.500 0.500 0.500  30
  0.000 0.000 0.000  40
  0.500 0.000 0.500  10
  0.625 0.250 0.625   1
```

São os pontos L, $\Gamma$, X e U, com 30, 40 e 10 divisões entre eles. O `nbnd = 8` é obrigatório: sem ele, o programa calcula só as 4 bandas ocupadas de um isolante, e não há gap para medir.

:::care A ordem importa
O cálculo de bandas lê a densidade de `outdir`. Se você mudar a rede ou o corte, refaça **os dois**. Um cálculo de bandas sobre a densidade errada roda sem reclamar.
:::

## Tirar o gap da saída

Um programa curto lê os blocos de energias e procura as bordas. Salve como `gap.py`:

```python
import re
text = open("si.bands.out").read()
blocks = re.findall(r"k =(.*?)\(.*?bands \(ev\):\n\n(.*?)\n\n", text, re.S)
points = [(k.strip(), [float(x) for x in re.findall(r"-?\d+\.\d+", e)])
          for k, e in blocks]
filled = 4  # 8 / 2
top = max(points, key=lambda p: p[1][filled - 1])
bottom = min(points, key=lambda p: p[1][filled])
print(len(points), "k points")
print("top of valence     ", top[1][filled - 1], "eV at", top[0])
print("bottom of conduction", bottom[1][filled], "eV at", bottom[0])
print("gap", round(bottom[1][filled] - top[1][filled - 1], 3), "eV")
```

```bash
pw.x -in si.bands.in > si.bands.out
python3 gap.py
```

```text
81 k points
top of valence      6.2065 eV at 0.0000 0.0000 0.0000
bottom of conduction 6.7053 eV at -0.8500 0.0000 0.0000
gap 0.499 eV
```

:::sim sibands

:::steps Conferir com o que já se sabe
1. O topo da valência está em $\Gamma$, e o fundo da condução a 85% do caminho até X.
? É o gap indireto do capítulo {ch:semiconductors}, no lugar certo.
2. O gap de 0,50 eV é menos da metade do medido.
? Esperado: é LDA, e o capítulo {ch:gap-problem} diz por quê.
3. A faixa de valência tem perto de 12 eV de largura.
? As ocupadas costumam sair bem. Se dessem 5 ou 30, haveria erro de entrada.
4. O nível 6,2065 não significa nada sozinho.
? Em um cristal infinito o zero de energia é arbitrário. Publique diferenças.
:::

## Uma molécula em doze linhas

Quanto custa desmontar a água em átomos? O PySCF responde em segundos:

```python
from pyscf import gto, dft

def energy(atoms, spin):
    mol = gto.M(atom=atoms, basis="def2-tzvp", spin=spin, verbose=0)
    calc = dft.UKS(mol)
    calc.xc = "pbe"
    return calc.kernel()

water = energy("O 0 0 0.1173; H 0 0.7572 -0.4692; H 0 -0.7572 -0.4692", 0)
parts = energy("O 0 0 0", 2) + 2 * energy("H 0 0 0", 1)
print("atomization energy:", round((parts - water) * 27.2114, 2), "eV")
```

```text
atomization energy: 10.0 eV
```

O `spin` é o número de elétrons desemparelhados: 2 no oxigênio, 1 no hidrogênio. Esquecê-lo é o erro mais comum, e ele estraga a energia do átomo solto, não a da molécula. Troque `"pbe"` por `"pbe0"`, `"scan"` ou `"hf"` e refaça a comparação do capítulo {ch:functionals}.

## O mesmo hábito no navegador

O [VelloTB](https://iagolirapasssos.github.io/vello-tb/) tem uma DFT de ondas planas dentro da página, escrita a partir do programa aberto [eminus](https://github.com/wangenau/eminus) e conferida contra as energias de referência dele [@vellotb; @vellotbval; @eminus2025]. Serve para sistemas pequenos, e tem uma vantagem didática: faz a DFT e o tight binding da **mesma** estrutura, com a mesma malha.

:::steps Grafeno pelos dois métodos
1. **Novo > Grafeno**, aba **Estudo**, e no alto escolha **Os dois, comparados**.
? O painel mostra 2794 ondas planas, 8 elétrons e a malha $15\times15\times1$. O tight binding tem uma matriz $2\times2$.
2. Em **Opções do DFT** ficam o funcional, PBE ou LDA, o corte e o vácuo. Deixe no automático e aperte **Rodar**.
? Quando fizemos esta conta, levou 77 segundos em um núcleo. A DFT gastou 71 deles.
3. Em **Resultados**, veja **Diferença em relação ao DFT**.
? Erro quadrático médio de 0,39 eV: 0,16 na valência e 0,53 na condução. O próximo capítulo explica de onde ele vem.
4. Peça **Script com estas opções**.
? Ele baixa um arquivo de Python que refaz a conta no eminus ou no PySCF. É a sua segunda opinião.
:::

## Quando dá errado

| Sintoma | Causa provável | O que fazer |
| --- | --- | --- |
| o ciclo oscila e não converge | metal tratado como isolante, ou mistura forte | smearing; `mixing_beta` menor |
| energia absurda | átomos sobrepostos, unidade trocada | desenhe a estrutura e meça as ligações |
| gap zero em isolante | poucas bandas, ou o funcional | conte os elétrons; olhe as ocupações |
| forças que não somam zero | corte baixo | suba o corte |

## Exercícios

1. Refaça os dois cálculos com `ecutwfc` de 12, 20 e 30. O gap converge antes ou depois da energia total?
2. Escreva um laço que varie `celldm(1)` de 9,8 a 10,7 e ajuste a curva. Que rede você obtém?
3. Que linhas mudar para calcular o alumínio, um metal com um átomo por célula?

:::deep Respostas
1. Antes. Ele é uma diferença entre níveis do mesmo cálculo, e parte do erro se cancela.
2. Por volta de 10,208 raios de Bohr, ou 5,402 Å.
3. `nat`, a espécie e a massa, `celldm(1)`, as posições, uma malha mais densa e, em `&system`, `occupations = 'smearing'` com `smearing` e `degauss`.
:::

## Teste o que ficou

:::quiz
? Por que são precisos dois cálculos para ter as bandas?
+ O primeiro acha a densidade em uma malha, e o segundo usa esse potencial em uma linha | Certo. Uma linha de pontos não daria uma densidade correta.
- Porque são funcionais diferentes | O funcional é o mesmo.
- Para conferir o resultado | O segundo não confere o primeiro: depende dele.
? A saída não tem a linha com o ponto de exclamação. O que fazer?
- Usar a última energia escrita | Ela não é o resultado.
+ Descobrir por que o ciclo não convergiu | Isso. Nada depois dali é confiável.
- Rodar as bandas assim mesmo | Elas herdariam o erro.
? O que você precisa guardar para outro refazer a sua conta?
- Só o gráfico | Dele não se refaz nada.
- Só as saídas | Ajudam, mas a entrada é que define a conta.
+ As entradas, os pseudopotenciais, a versão do programa e o `gap.py` | Sim. São poucos kilobytes, e valem o artigo.
:::
