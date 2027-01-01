# Os cálculos por trás dos números do livro

Programas usados para gerar os dados de `js/sims/dft-data.js` e as tabelas dos capítulos de DFT. São os originais, curtos e sem polimento, guardados para que qualquer pessoa possa refazer as contas.

- **Precisa de:** Quantum ESPRESSO 6.7 ou mais novo (`pw.x`, `ph.x`), Python 3 com NumPy, SciPy e PySCF 2.15.
- **Cuidado:** o pacote 6.7 do Ubuntu 24.04 para com `buffer overflow detected` com estas entradas. Use uma versão mais nova, compilada ou de outro canal.
- **Pseudopotenciais:** `Si.pz-vbc.UPF`, `Si.pbe-rrkj.UPF`, `Al.pz-vbc.UPF` e `C.pbe-rrkjus.UPF`, da [biblioteca antiga do Quantum ESPRESSO](https://pseudopotentials.quantum-espresso.org/legacy_tables/original-qe-pp-library), em uma pasta `pp/` aqui dentro.
- **Como rodar:** `python3 si_corte_e_k.py`, dentro desta pasta. As saídas ficam em `w/`.

| Arquivo | O que calcula |
|---|---|
| `run.py` | funções comuns: escreve a entrada, roda o `pw.x`, lê a energia |
| `si_corte_e_k.py`, `si_diferencas.py` | convergência do silício |
| `al_smearing.py` | alumínio com quatro tipos de smearing |
| `si_estado.py` | energia por volume, LDA e PBE |
| `si_bandas.py`, `si_hibridos.py` | bandas do silício; PBE, HSE e PBE0 |
| `si_dfpt.py`, `si_fonon_elastico.py` | fônon óptico por dois caminhos e constantes elásticas |
| `grafeno_bandas.py`, `grafeno_ajuste1.py`, `grafeno_ajuste2.py` | bandas π e os ajustes de tight binding |
| `h2_curvas.py`, `atomizacao.py` | moléculas com o PySCF |
| `si_fonons.py`, `si_dispersao.py`, `si_dilatacao.py` | fônons em três redes, curvas de dispersão e densidade de modos, calor específico e dilatação quase-harmônica (`js/sims/ph-data.js`) |
| `magico.py` | bandas do grafeno torcido no modelo contínuo de Bistritzer e MacDonald, 16 ângulos |
| `mott_ipt.py` | espectros do modelo de Hubbard com DMFT e perturbação iterada, rede de Bethe |
| `dados.py` | junta os dois em `js/sims/mat-data.js` |
| `fitas-esticadas.velo`, `fitas-borda.velo` | o projeto guiado do último capítulo: gap de fitas esticadas, rodado no VelloTB 1.10. Cole na aba VelloScript da [IDE](https://iagolirapasssos.github.io/vello-tb/) |
