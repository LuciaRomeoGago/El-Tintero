"""Aplica en el código los mismos cambios de la auditoría unslop que se hicieron en Figma.
Correr desde la carpeta del repo: python3 herramientas/unslop.py. Se puede volver a correr sin romper nada.
Hace falta mientras las páginas no se vuelvan a generar desde Figma (que ya tiene estos cambios)."""
import json, re, pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent / "web" / "src"
TEXTOS = json.loads((pathlib.Path(__file__).parent / "unslop_textos.json").read_text(encoding="utf-8"))
IMPORT_TRAZO = 'import Trazo from "../componentes/Trazo.jsx";'


def puntos(s):
    # el "·" como separador pasa a coma, igual que en Figma
    s = re.sub(r"\s·\s*\n", ",\n", s)
    s = s.replace(" · ", ", ")
    s = re.sub(r"^· ", "", s)
    return re.sub(r" ·$", ",", s)


def redondear(m):
    v = float(m.group(1))
    return f"{round(v / 4) * 4}px" if v > 2 and v % 4 else m.group(0)


def regla(cuerpo):
    lexend = '"Lexend Mega"' in cuerpo
    mayus = re.search(r"text-transform:\s*uppercase", cuerpo)
    ls = re.search(r"letter-spacing:\s*([0-9.]+)", cuerpo)
    if lexend or (mayus and ls and float(ls.group(1)) > 0):
        cuerpo = re.sub(r"\s*text-transform:\s*uppercase;?", "", cuerpo)
        cuerpo = re.sub(r"letter-spacing:\s*[^;]+", "letter-spacing: 0", cuerpo)
        if lexend:
            cuerpo = cuerpo.replace('"Lexend Mega"', '"Public Sans"')
            cuerpo = re.sub(r"font-size:\s*11px", "font-size: 13px", cuerpo)
        if lexend or '"Public Sans"' in cuerpo:
            cuerpo = re.sub(r"font-weight:\s*(600|700)", "font-weight: 500", cuerpo)
            cuerpo = re.sub(r"font-size:\s*12px", "font-size: 13px", cuerpo)
    tam = re.search(r"font-size:\s*([0-9.]+)px", cuerpo)
    if tam and float(tam.group(1)) < 20:
        cuerpo = re.sub(r"letter-spacing:\s*-[0-9.]+(px|em)", "letter-spacing: 0", cuerpo)
    # espacios en la grilla de 4, como el autolayout de Figma
    cuerpo = re.sub(r"((?:padding[a-z-]*|gap|row-gap|column-gap):[^;]*)",
                    lambda d: re.sub(r"([0-9]+(?:\.[0-9]+)?)px", redondear, d.group(1)), cuerpo)
    return cuerpo


def css(texto):
    texto = re.sub(r"\{([^{}]*)\}", lambda m: "{" + regla(m.group(1)) + "}", texto)
    texto = re.sub(r"linear-gradient\(\d+deg, #EEF7C9 0%, #E1F2E4 45%, #D3ECF5 100%\)", "none", texto)
    return texto.replace("rgb(174 214 0 / .4)", "rgb(22 21 15 / .12)")


def jsx(texto):
    def nodo(m):
        t = puntos(m.group(1))
        t = TEXTOS.get(t.strip(), t) if t.strip() in TEXTOS else t
        t = t.replace("✓", '<Trazo forma="tilde" className="tilde-texto" />')
        return ">" + t + "<"
    nuevo = re.sub(r">([^<>{}]+)<", nodo, texto)
    if "tilde-texto" in nuevo and IMPORT_TRAZO not in nuevo and "import Trazo" not in nuevo:
        nuevo = IMPORT_TRAZO + "\n" + nuevo
    return nuevo


def main():
    cambios = 0
    for f in RAIZ.rglob("*"):
        if f.suffix not in (".css", ".jsx", ".js"):
            continue
        viejo = f.read_text(encoding="utf-8")
        if f.suffix == ".css":
            nuevo = css(viejo)
        elif f.suffix == ".jsx":
            nuevo = jsx(viejo)
        else:
            nuevo = re.sub(r'(["`])([^"`\n]*? · [^"`\n]*)\1', lambda m: m.group(1) + puntos(m.group(2)) + m.group(1), viejo)
        if nuevo != viejo:
            f.write_text(nuevo, encoding="utf-8")
            cambios += 1
    print(f"{cambios} archivos cambiados")


def _prueba():
    assert puntos("Miércoles · 18:30 h") == "Miércoles, 18:30 h"
    assert regla('font-family: "Lexend Mega"; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase;') \
        == 'font-family: "Public Sans"; font-size: 13px; letter-spacing: 0;'
    assert "padding: 56px 128px 80px" in regla("padding: 56px 128px 81px;")
    assert "padding: 10.32px" not in regla("padding: 10.32px;")
    assert "letter-spacing: 0" in regla("font-size: 14px; letter-spacing: -0.26px;")
    assert jsx('<p className="a">✓ listo</p>').count("<Trazo") == 1


if __name__ == "__main__":
    _prueba()
    main()
