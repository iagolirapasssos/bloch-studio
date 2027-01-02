---
lead: All of electromagnetism fits in four lines, and the four are written with three derivatives: the gradient, the divergence and the curl. Once you know what each one measures, Maxwell's equations read like sentences.
- calculate gradient, divergence and curl
- say in words what each one measures
- use the theorems of Gauss and Stokes
- deal with the singularity of a point charge
---
## Fields: a value at every point

The temperature of a room is a scalar field: a number at each point. The wind is a vector field: an arrow at each point. Electromagnetism uses both kinds, and always asks the same thing: how does the field change from one point to the next?

For a scalar field, the answer is the [[gradient]] [@strangcalc]:

:::eq grad-eq

On a map of heights, the gradient points uphill along the steepest path. Walking sideways, along a contour line, the height does not change. That is why the gradient is always perpendicular to the surfaces on which the field is constant.

## The divergence: how much is born here

Imagine a tiny box in a river. If more water leaves than enters, there is a spring inside. The outgoing [[em-flux]], divided by the volume of the box, is the [[divergence]]. Add many neighbouring boxes: what leaves one enters the next, and only the outer surface is left. This is Gauss's theorem:

:::eq div-thm

:::steps Checking the theorem on a cube
1. Take $\mathbf{F} = (x^2,\ y,\ 0)$ in the cube of side 1 with a corner at the origin.
? A simple field, so that both calculations fit here.
2. The divergence is $2x + 1$. The sum over the volume is $\int_0^1(2x + 1)\,dx = 1 + 1 = 2$.
? Only $x$ matters; the other two integrals give 1.
3. Through the face $x = 1$, $1$ leaves. Through the face $y = 1$, $1$ leaves. On the other four, the perpendicular component is zero.
? At $x = 0$ and $y = 0$ the perpendicular field vanishes, and on the $z$ faces there is none.
4. The total flux is 2, equal to the sum inside.
? Two different calculations, one number.
:::

## The curl: how much turns here

Now put a small paddle wheel in the river. If the water runs faster on one side than on the other, the wheel turns, even if the river is straight. The [[curl]] measures this turning: the circulation around a tiny curve, divided by its area. Stokes's theorem adds the turnings up:

:::eq stokes-thm

A disc turning with angular velocity $\omega$ has $\mathbf{v} = \boldsymbol\omega\times\mathbf{r} = (-\omega y,\ \omega x,\ 0)$, and the curl is $2\omega$, the same at every point.

:::sim emfields

Choose "Charged wire" and take the square away from the centre: the flux drops to zero, although the field is still there. What enters on one side leaves on the other. With "Wire with current", the same happens to the circulation. The field is everywhere; the source, only in the wire.

:::care Curved is not turning
The lines of "Wire with current" are circles, and even so the curl is zero outside the wire. The lines of "Slides" are straight, and the curl is not zero. Look at the paddle wheel, not at the drawing of the lines.
:::

## Two identities that work through the whole book

Two combinations always give zero [@strangcalc]:

- $\nabla\times(\nabla f) = 0$: a gradient does not turn. If a field does not turn anywhere in a region without holes, it is the gradient of some scalar. That is where the electric potential comes from.
- $\nabla\cdot(\nabla\times\mathbf{F}) = 0$: a curl has no springs. If a field has no springs, it can be written as a curl. That is where the vector potential comes from.

A third one, $\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}$, will turn Maxwell's equations into a wave equation.

:::idea Knowing the sources is enough
Helmholtz's theorem says that a field that dies off fast enough at infinity is determined by its divergence and its curl [@griffithsem; @zangwill]. That is why Maxwell's equations are exactly this: the divergence and the curl of $\mathbf{E}$ and of $\mathbf{B}$.
:::

## Spherical coordinates and the point charge

With spherical symmetry, areas grow as $r^2$, and the derivatives must account for it:

$$\nabla\cdot\left(F_r\,\hat{\mathbf{r}}\right) = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2F_r\right), \qquad \nabla^2f(r) = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial f}{\partial r}\right)$$

Put $F_r = 1/r^2$, the field of a charge. The divergence is zero at every point with $r \neq 0$. But the flux through any sphere is $4\pi$. The two facts agree only if the whole source sits at the origin, in one point: $\nabla\cdot\left(\hat{\mathbf{r}}/r^2\right) = 4\pi\,\delta^3(\mathbf{r})$. This is the [[delta-function]] of chapter {ch:function-spaces}, now in three dimensions.

## Exercises

1. Calculate the gradient of $f = 1/r$.
2. Does the field $\mathbf{F} = (y, x, 0)$ have a potential? Which one?
3. Show that the volume of a body is $\tfrac13\oint\mathbf{r}\cdot d\mathbf{A}$.

:::deep Answers
1. $-\hat{\mathbf{r}}/r^2$. It points inwards, where $f$ grows.
2. Yes: the curl is $\partial_xx - \partial_yy = 1 - 1 = 0$, and $f = xy$.
3. $\nabla\cdot\mathbf{r} = 3$, and Gauss's theorem does the rest.
:::

## Test what stayed

:::quiz
? The divergence of a field is zero throughout a region. Then
- the field is zero there | A uniform field has zero divergence.
+ everything that enters any volume in it also leaves | That's it. There are no springs or drains.
- the lines are straight | The field of a wire with current has zero divergence and circular lines.
? Why is the gradient perpendicular to contour lines?
+ Because along them the field does not change | Right: $df = 0$ requires a zero scalar product.
- Because its curl is zero | True, but the reason is another.
- It is perpendicular only on maps | It holds for any smooth field.
? The field $\hat{\mathbf{r}}/r^2$ has a divergence that is
- zero everywhere | The flux through the sphere would be zero, and it is not.
- $4\pi$ everywhere | Away from the origin it is zero.
+ zero away from the origin and a delta at it | Yes. The source is a point.
:::
