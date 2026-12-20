"""Ejemplo didáctico independiente de un campo biestable, en 1D y 2D.

No ejecuta el software interno de Catedral ni reproduce sus campañas.
El estado inicial representa un dominio ya preparado; no se simula la excitación.
"""
import argparse
import csv
import json
from pathlib import Path
import numpy as np


def laplace(u, dx):
    return sum((np.roll(u, 1, axis=a) + np.roll(u, -1, axis=a) - 2*u)
               for a in range(u.ndim)) / dx**2


def experiment(dim, n=81, length=40., dt=0.025, duration=30., radius=5., diffusivity=1.):
    if dim not in (1, 2) or n < 5 or length <= 0 or duration <= 0 or radius <= 0 or diffusivity <= 0:
        raise ValueError("Parámetros fuera de rango")
    dx = length/n
    if not 0 < dt <= 1/(2*dim*diffusivity/dx**2+2):
        raise ValueError("Paso temporal demasiado grande para el criterio conservador")
    if radius >= length/2:
        raise ValueError("El dominio inicial debe ser menor que la mitad de la caja")
    x = (np.arange(n) - n//2)*dx
    distance = np.abs(x) if dim == 1 else np.hypot(x[:, None], x[None, :])
    u = np.tanh((radius-distance)/np.sqrt(2))
    steps = int(np.ceil(duration/dt))
    dt = duration/steps
    sample_steps = set(np.rint(np.linspace(0, steps, 61)).astype(int))
    data = []
    for k in range(steps+1):
        if k in sample_steps:
            active = int(np.count_nonzero(u>0))
            surface = active*dx**dim
            energy = float(np.sum((u*u-1)**2/4) * dx**dim)
            energy += sum(float(np.sum((np.roll(u,-1,axis=a)-u)**2)) for a in range(dim))*diffusivity*dx**dim/(2*dx**2)
            midpoint = u[n//2] if dim == 2 else u
            data.append({"t":k*dt, "measure":surface, "energy":energy,
                         "center":float(u[(n//2,)*dim]), "slice":np.round(midpoint, 4).tolist(),
                         "field":np.round(u[::3,::3], 3).tolist() if dim == 2 else None})
        if k != steps:
            u += dt*(diffusivity*laplace(u,dx) + u-u**3)
            if not np.all(np.isfinite(u)):
                raise ArithmeticError("Estado no finito")
    return {"dimension":dim,"dx":dx,"dt":dt,"length":length,"radius":radius,
            "D":diffusivity,"frames":data}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=Path("resultados"))
    parser.add_argument("--n", type=int, default=81)
    parser.add_argument("--duration", type=float, default=30.)
    parser.add_argument("--dt", type=float, default=0.025)
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    results = [experiment(d, n=args.n, dt=args.dt, duration=args.duration) for d in (1,2)]
    (args.out/"trayectorias.json").write_text(json.dumps(results, ensure_ascii=False))
    with (args.out/"medidas.csv").open("w", newline="") as f:
        writer=csv.writer(f)
        writer.writerow(["dimension","t","medida_positiva","energia_discreta","campo_centro"])
        for r in results:
            writer.writerows((r["dimension"],f["t"],f["measure"],f["energy"],f["center"]) for f in r["frames"])
    for r in results:
        a,b=r["frames"][0],r["frames"][-1]
        print(f'{r["dimension"]}D: medida inicial={a["measure"]:.4f}, final={b["measure"]:.4f}; horizonte={b["t"]:.1f}')


if __name__ == "__main__":
    main()
