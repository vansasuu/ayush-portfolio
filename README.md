# Ayush Wange · Portfolio

**Live:** https://vansasuu.github.io/ayush-portfolio/

I'm a software engineer finishing an MSc in Advanced Computer Science at the University of Sheffield. I like building backend systems that are tested and containerised, and using knowledge graphs to keep LLM output reliable.

This site is a single scrolling page in five short chapters:

| Chapter | What's there |
|---|---|
| **Build** | My work. Headline project: **SchemaAdvisor**, which turns plain-English requirements into a validated PostgreSQL schema through an 8-stage pipeline (GraphRAG retrieval, a constrained LLM, live validation). The pipeline lights up step by step as you scroll. Below it, short films of three live sites: **GearSync**, **Recc** and **Top Shelf**. |
| **Wander** | Places that shaped me, from Latur to Sheffield, Tokyo to Barcelona. |
| **Study** | MSc at Sheffield, BTech in Computer and Communication Engineering at Manipal University Jaipur, and a line I live by. |
| **Compete** | Football captain at Manipal (45+ players) and a top-3 finish in India at CS:GO. |
| **Next** | What I'm looking for, plus contact links, CV, GitHub and LeetCode. |

## Built with
Plain HTML, CSS and JavaScript: no frameworks, no libraries, no external fonts or CDNs.
- The pipeline animation is pure SVG + CSS, driven by `IntersectionObserver`.
- Works without JavaScript, respects `prefers-reduced-motion`, and can be used with the keyboard alone (skip link, visible focus).
- Responsive from 390px phones up to wide desktops.

## Run it locally
```bash
git clone https://github.com/vansasuu/ayush-portfolio.git
cd ayush-portfolio
python3 -m http.server 8080   # then open http://localhost:8080
```

## Files
| Path | What |
|---|---|
| `index.html` | the page |
| `style.css` | layout, palette, motion |
| `src/main.js` | scroll reveals, chapter counter, pipeline lighting, the kickable football |
| `src/*.jpg, *.png` | photos |
| `src/*.mp4, *.webp` | films of the live projects, and their first frames |
| `docs/` | design notes |

## Contact
Ayushwange11@gmail.com · [GitHub](https://github.com/vansasuu) · [LinkedIn](https://linkedin.com/in/ayush-wange-54b882252)
