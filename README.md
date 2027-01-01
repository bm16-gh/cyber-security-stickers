![Hunt Club • Cyber Security Stickers • 250 designs across 30 topics](gallery/cover.png)

<p align="center">
  <a href="https://github.com/bm16-gh/cyber-security-stickers/releases/latest/download/Sticker-Studio.html"><b>Download Sticker Studio</b></a>　 ·　 <a href="gallery/vol-05.md">Newest 50</a>　 ·　 <a href="gallery/README.md">Browse by topic</a>　 ·　 <a href="#print-a-sheet">Print a sheet</a>
</p>

A personal collection for threat hunters, pentesters, and anyone who has ever closed an alert only to watch it reopen. Pick a favorite below or take all 250 offline in [one HTML file](https://github.com/bm16-gh/cyber-security-stickers/releases/latest).

## From the collection

<table>
<tr>
<td align="center" width="25%"><a href="artwork/CS-245.jpg"><img src="gallery/previews/CS-245.webp" width="195" alt="PERSISTENCE"></a><br><a href="gallery/vol-05.md">CS-245</a> · Threat hunting</td>
<td align="center" width="25%"><a href="artwork/CS-053.jpg"><img src="gallery/previews/CS-053.webp" width="195" alt="Human Firewall • Bypassed by Pizza"></a><br><a href="gallery/vol-02.md">CS-053</a> · Social engineering</td>
<td align="center" width="25%"><a href="artwork/CS-241.jpg"><img src="gallery/previews/CS-241.webp" width="195" alt="TINY ATTACK SURFACE"></a><br><a href="gallery/vol-05.md">CS-241</a> · Threat hunting</td>
<td align="center" width="25%"><a href="artwork/CS-247.jpg"><img src="gallery/previews/CS-247.webp" width="195" alt="OUT OF OFFICE"></a><br><a href="gallery/vol-05.md">CS-247</a> · Phishing</td>
</tr>
<tr>
<td align="center" width="25%"><a href="artwork/CS-202.jpg"><img src="gallery/previews/CS-202.webp" width="195" alt="PURPLE TEAM"></a><br><a href="gallery/vol-05.md">CS-202</a> · Detection engineering</td>
<td align="center" width="25%"><a href="artwork/CS-249.jpg"><img src="gallery/previews/CS-249.webp" width="195" alt="SINGLE POINT OF FAILURE"></a><br><a href="gallery/vol-05.md">CS-249</a> · Governance</td>
<td align="center" width="25%"><a href="artwork/CS-246.jpg"><img src="gallery/previews/CS-246.webp" width="195" alt="QUARANTINED"></a><br><a href="gallery/vol-05.md">CS-246</a> · Incident response</td>
<td align="center" width="25%"><a href="artwork/CS-244.jpg"><img src="gallery/previews/CS-244.webp" width="195" alt="LATERAL MOVEMENT"></a><br><a href="gallery/vol-05.md">CS-244</a> · Threat hunting</td>
</tr>
</table>

## All 250 stickers

Each gallery has 50 designs, newest first. The JPG links open the full print images. Each SVG contains the matching cut line at the default size.

| Gallery | Sticker IDs |
| :--- | :--- |
| [**01**　Hats, hunts and rules of engagement](gallery/vol-01.md) | CS-001 – CS-050 |
| [**02**　The human firewall and the SOC](gallery/vol-02.md) | CS-051 – CS-100 |
| [**03**　Phishing, cloud and detection](gallery/vol-03.md) | CS-101 – CS-150 |
| [**04**　From the kernel to threat intel](gallery/vol-04.md) | CS-151 – CS-200 |
| [**05**　Threat hunters after hours](gallery/vol-05.md) | CS-201 – CS-250 |

## Print a sheet

1. [Download Sticker-Studio.html](https://github.com/bm16-gh/cyber-security-stickers/releases/latest/download/Sticker-Studio.html) and open the saved file in a browser. The artwork travels with it. No installation or internet connection is needed after download.
2. Search for a title or ID, such as **CS-053** for *Human Firewall • Bypassed by Pizza*. Click the artwork to select it, the dimensions to resize it, and **+** for extra copies.
3. Choose a paper size and check the preview. Use **Save picks** to keep a combination for later.
4. Choose **Download print PDF** and print at **Actual size / 100%**. Test on plain paper first. For a cutter, use **Cut SVG** on each sheet and keep the page dimensions unchanged.

[![Sticker Studio with six of the newest designs arranged on US Letter paper](gallery/studio.png)](gallery/studio.png)

<details>
<summary><b>Project files and offline build</b></summary>

The [release](https://github.com/bm16-gh/cyber-security-stickers/releases/latest) contains the ready-to-open Studio. To rebuild from a checkout, run `node build.cjs` in the repository root with Node.js 18 or newer. The command writes `Sticker-Studio.html` locally using only the files in this repository.

- [Artwork](artwork/) and [transparent previews](gallery/previews/) share stable sticker IDs.
- [Cut outlines](cuts/) use the same paths as the sheet designer.
- [Catalog](studio/catalog.json) stores titles, topics, sizes and contour points. [Layout](studio/layout.js) packs the sheets and exports PDF and SVG files.
- The bundled [pdf-lib](studio/vendor/pdf-lib.min.js) includes its license notice.

</details>
