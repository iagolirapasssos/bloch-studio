---
lead: An arrow, a list of prices, a polynomial, the state of an electron: all are vectors, because the same two operations work on all of them. This chapter defines what a vector is, what a basis is, and why choosing the basis well is half the work in physics.
- recognize a vector space by its rules
- decide whether a set of vectors is independent
- find a basis and the dimension of a space
- write the same vector in two bases
---
## Two operations are enough

Start with lists of numbers. The vector $\mathbf{v} = (2, 1)$ is an arrow that goes 2 to the right and 1 up. Two things can be done with lists: add them, component by component, and multiply them by a number, which is called a scalar:

$$\begin{pmatrix}2\\1\end{pmatrix} + \begin{pmatrix}-1\\3\end{pmatrix} = \begin{pmatrix}1\\4\end{pmatrix}, \qquad 3\begin{pmatrix}2\\1\end{pmatrix} = \begin{pmatrix}6\\3\end{pmatrix}$$

The sum is the parallelogram rule: walk the first arrow and then the second. The scalar stretches, shrinks or flips. Putting the two operations together gives the **linear combination**, the most used phrase of this module:

:::eq lincomb

:::sim combo

Move α and β until the orange vector lands on a point you chose. With 60° between the two vectors, every point of the plane is reached, and in only one way. Now take the angle to 0°. The plane becomes a line: v no longer brings anything new.

## What counts as a vector

A [[vector-space]] is any set in which adding and multiplying by a scalar never takes you out of it, and where the usual rules of arithmetic hold [@zw805la; @axler2024]. There are eight:

| Rule | In symbols |
| --- | --- |
| Order does not matter | $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ |
| Grouping does not matter | $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$ |
| There is a zero | $\mathbf{v} + \mathbf{0} = \mathbf{v}$ |
| There is an opposite | $\mathbf{v} + (-\mathbf{v}) = \mathbf{0}$ |
| The number 1 changes nothing | $1\,\mathbf{v} = \mathbf{v}$ |
| Scalars combine | $\alpha(\beta\mathbf{v}) = (\alpha\beta)\mathbf{v}$ |
| Distributes over vectors | $\alpha(\mathbf{u} + \mathbf{v}) = \alpha\mathbf{u} + \alpha\mathbf{v}$ |
| Distributes over scalars | $(\alpha + \beta)\mathbf{v} = \alpha\mathbf{v} + \beta\mathbf{v}$ |

The list looks like red tape, but it pays well: whatever is proved from it alone holds for **all** spaces at once. Here are four of them:

- **Lists of $n$ real numbers, $\mathbb{R}^n$, or complex ones, $\mathbb{C}^n$.** Quantum mechanics uses the complex ones, and not on a whim: there are network experiments in which a theory with real numbers only, joining systems by the same rule, predicts different results [@renou2021].
- **Polynomials of degree up to 2.** Add $1 + x$ to $3x^2$ and the result is still a polynomial of degree up to 2.
- **2 × 2 matrices.** They add element by element.
- **Wave functions.** If $\psi_1$ and $\psi_2$ are possible states, so is $\alpha\psi_1 + \beta\psi_2$. Physicists call this [[superposition]].

:::care One that is not
The colours of a screen, with each channel between 0 and 255, do not form a vector space: the sum of two whites leaves the range, and there is no negative colour. Positions on a map do not either, unless there is an origin: "Paris plus Rome" means nothing, although the difference between the two cities is a vector.
:::

## Subspaces

A [[subspace]] is a vector space inside another. Three questions are enough to check it: is the zero there? Does the sum of two elements stay there? Does a multiple of an element stay there? In three-dimensional space the only subspaces are these: the origin, the lines through the origin, the planes through the origin and the whole space. A plane that misses the origin fails the first question.

The simplest way to build a subspace is to take a few vectors and gather all their linear combinations. The result is the [[span]] of those vectors.

## Independence: nobody is redundant

Vectors are [[linear-independence|linearly independent]] when none of them is a combination of the others. The definition used in calculations is this one:

:::eq independence

:::steps Are these three vectors independent?
1. Take $\mathbf{v}_1 = (1, 2, 1)$, $\mathbf{v}_2 = (2, 5, 3)$ and $\mathbf{v}_3 = (1, 3, 2)$, and write $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$.
? The question is whether there is a solution other than $c_1 = c_2 = c_3 = 0$, which always exists.
2. Component by component: $c_1 + 2c_2 + c_3 = 0$, $2c_1 + 5c_2 + 3c_3 = 0$ and $c_1 + 3c_2 + 2c_3 = 0$.
? An equality between lists is one equation for each position of the list.
3. Second minus twice the first: $c_2 + c_3 = 0$. Third minus the first: $c_2 + c_3 = 0$, the same thing.
? Two equations are left for three unknowns, so one is free.
4. Choose $c_3 = 1$: then $c_2 = -1$ and $c_1 = 1$. So $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$, and they are **dependent**.
? Check the first component: $1 - 2 + 1 = 0$. The span is a plane, not the whole space.
:::

## Basis and dimension

A [[vector-basis]] is an independent set that spans the whole space: nothing missing, nothing spare. Two facts hold up the rest of the book [@axler2024]:

- **In a basis, each vector is written in exactly one way.** If there were two, their difference would give a zero combination with non-zero coefficients.
- **All bases of a space have the same number of vectors.** That number is the [[dimension]].

Polynomials of degree up to 2 have dimension 3: the simplest basis is $\{1, x, x^2\}$. The 2 × 2 matrices have dimension 4. The spin of an electron has dimension 2. The wave function of an electron on a line has infinite dimension, and the chapter {ch:function-spaces} shows what changes.

:::deep Why every basis has the same size
Suppose that $\mathbf{b}_1, \dots, \mathbf{b}_n$ span the space and that $\mathbf{w}_1, \dots, \mathbf{w}_m$ are independent. Let us see that $m \le n$.

Since the $\mathbf{b}$ span everything, $\mathbf{w}_1 = \sum_i a_i\mathbf{b}_i$, with some $a_i \neq 0$. Isolate that $\mathbf{b}_i$: it is a combination of $\mathbf{w}_1$ and the other $\mathbf{b}$. So it can be swapped for $\mathbf{w}_1$, and the list still spans everything. Repeat with $\mathbf{w}_2$: its expansion must contain some $\mathbf{b}$ that is still left, because $\mathbf{w}_2$ is not a multiple of $\mathbf{w}_1$. Each swap uses up one $\mathbf{b}$. If $m > n$, the $\mathbf{b}$ would run out first, and the next $\mathbf{w}$ would be a combination of the previous ones, which is forbidden. So $m \le n$.

Now take two bases, with $m$ and $n$ vectors. Each is independent and each spans everything, so $m \le n$ and $n \le m$.
:::

## The same vector, other numbers

The components are not the vector: they are its address in a basis. Change the basis and the numbers change, while the arrow stays where it was.

:::steps Changing basis in the plane
1. Take $\mathbf{v} = (3, 1)$ and the new basis $\mathbf{b}_1 = (1, 1)$, $\mathbf{b}_2 = (1, -1)$.
? The two are independent: neither is a multiple of the other. In two dimensions that is enough to be a basis.
2. Look for $c_1$ and $c_2$ with $c_1\mathbf{b}_1 + c_2\mathbf{b}_2 = \mathbf{v}$, that is, $c_1 + c_2 = 3$ and $c_1 - c_2 = 1$.
? Finding components in a new basis is always solving a linear system.
3. Add the two: $c_1 = 2$. Subtract: $c_2 = 1$.
? The same vector has address $(3, 1)$ in the old basis and $(2, 1)$ in the new one.
:::

:::idea Why this matters in physics
Almost every problem in this book is solved by the question "in which basis does this become simple?". In a crystal, the basis of atoms describes a defect well, and the basis of waves describes a free electron well. The electron is the same. What changes is how many numbers you need to describe it.
:::

## Exercises

1. Are the vectors $(1, 1, 0)$, $(0, 1, 1)$ and $(1, 0, 1)$ independent?
2. Do the 2 × 2 matrices with zero trace form a subspace? Of what dimension?
3. Write $x^2$ in the basis $\{1,\ x,\ (3x^2 - 1)/2\}$.

:::deep Answers
1. Yes. The equations $c_1 + c_3 = 0$, $c_1 + c_2 = 0$ and $c_2 + c_3 = 0$ give $c_3 = -c_1$, $c_2 = -c_1$ and $-2c_1 = 0$.
2. Yes, of dimension 3: there are four elements and one condition, $M_{22} = -M_{11}$. The Pauli matrices, in the chapter {ch:matrix-functions}, are a basis.
3. $x^2 = \frac13\cdot 1 + 0\cdot x + \frac23\cdot\frac{3x^2 - 1}{2}$. The components are $(1/3, 0, 2/3)$.
:::

## Test what stayed

:::quiz
? Can four vectors in three-dimensional space be independent?
- Yes, if none is parallel to another | Not being parallel is not enough: one can be a combination of two.
+ Never | Right. In dimension 3, no independent set has more than three vectors.
- Only with complex components | The dimension is still 3.
? Is the set of solutions of $x + y + z = 1$ a subspace?
- Yes, because it is a plane | It also has to go through the origin.
+ No, because zero is not in it | Exactly. $0 + 0 + 0$ is not 1.
- Only if x, y and z are integers | Then not even multiples by 1/2 would stay inside.
? When the basis changes, what changes?
+ The components of the vector | Yes. The vector is the same, with another address.
- The vector | The vector does not know which basis you chose.
- The dimension of the space | All bases have the same number of vectors.
:::
