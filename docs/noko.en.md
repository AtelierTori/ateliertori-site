# Noko — user guide

🇫🇷 [Version française](noko.md)

**Noko** is [Atelier Tori](https://www.ateliertori.com)'s free tool for joiners and cabinetmakers: starting from a 3D project (SolidCraft, FBX, SketchUp…), it produces a **cutting list**, a **nesting layout** of the panels, a 3D preview, a **PDF** and sheets for **cutting suppliers**.

- Open the tool: <https://www.ateliertori.com/tool/noko/>
- Report a bug or suggest an idea: [GitHub issues](https://github.com/AtelierTori/ateliertori-site/issues)
- Everything runs **in your browser**: your files are never sent anywhere.
- The tool is available in **French and English**: use the FR / EN switch next to the light / dark switch. By default, Noko uses your browser's language.

## Free software

Noko is **open-source software**: its code is public in [this repository](https://github.com/AtelierTori/ateliertori-site/tree/main/tool/noko). You can read it, test it, suggest improvements or take inspiration from it.

If you use or reuse it, please **credit Atelier Tori as the author** (name and link to <https://www.ateliertori.com>).

> **License:** Noko's code is published under the [MIT license](../tool/noko/LICENSE): free use, copying, modification and redistribution, including commercial use, provided that the "SARL Atelier Tori" notice and the license text are kept. The logo, the "Atelier Tori" name, and the photographs and texts of the website are not part of it and remain the property of SARL Atelier Tori (see the [README](../README.md)).

> This guide is a work in progress and may differ from the latest version of the tool. Corrections and tutorials are welcome (see [Contributing](#contributing-to-the-documentation)).

---

## Contents

1. [Overview](#overview)
2. [Getting started: the home screen](#getting-started-the-home-screen)
3. [The top bar](#the-top-bar)
4. [Window: Settings](#window-settings)
5. [Window: 3D preview](#window-3d-preview)
6. [Window: Summary](#window-summary)
7. [Window: Stock materials](#window-stock-materials)
8. [Window: Cutting list](#window-cutting-list)
9. [Window: Nesting](#window-nesting)
10. [Exports: project, PDF and suppliers](#exports-project-pdf-and-suppliers)
11. [Saving and reopening a project (.noko)](#saving-and-reopening-a-project-noko)
12. [On a phone](#on-a-phone)
13. [FAQ](#faq)
14. [Contributing to the documentation](#contributing-to-the-documentation)

---

## Overview

It works in five steps:

1. **Prepare** your 3D model: **every part must have a material** (even a provisional one), see [Materials](#materials).
2. **Open** the project (drag and drop a `.sc`, `.fbx`, `.skp` or `.noko` file): the cutting list and the nesting come out right away.
3. **Check** the cutting list: parts, materials, grain direction, edges to band, notes.
4. **Enter** the panels you have (or can buy): the nesting adjusts automatically.
5. **Export** the PDF and/or the sheet for your supplier. If you wish, **save** the project as `.noko` to reopen it later with all the settings you changed in Noko.

The screen is made of windows (cards): *Settings*, *3D preview*, *Summary*, *Stock materials*, *Cutting list* and *Nesting*. Every change immediately recalculates the rest.

## Getting started: the home screen

On launch, a dotted area invites you to **drag and drop** your project, or to click the <img src="img/icones/open.svg" width="22" height="22" alt="" align="center"> **Open a file** button to choose a `.sc` (SolidCraft), `.fbx`, `.skp` (SketchUp) or `.noko` (Noko project) file.

> **Beta version:** for now, Noko reads a 3D model and produces the cutting list and the nesting from it. Free entry of parts and materials by hand, and the personal material library, are set aside: they may come back depending on contributions and feedback on the project.

### Accepted formats

- **SolidCraft (`.sc`)**: this format gives the **best results**. Parts, materials and **subassemblies** are read directly, as you structured them in SolidCraft.
- **FBX (`.fbx`)**: the 3D model is read for the preview and the parts. An FBX has no notion of subassembly: see below for how to get them.
- **SketchUp (`.skp`)**: Noko reads the file directly (all recent formats, from SketchUp 8 to 2026). **Each group or component placed in the model becomes a part**, and the first group that contains them becomes a **subassembly**. Parts placed at the root, outside any group, are filed under "900 – No group". Materials are the ones you applied in SketchUp. A file whose geometry is "flat" (no group or component) cannot be read: Noko tells you.
- **Noko project (`.noko`)**: a project already saved in Noko (older `.tori` files can still be opened).

Units are read from the file (millimeters, centimeters, meters or inches) and converted automatically. If the declared unit gives an implausible size, Noko deduces it from the dimensions and tells you.

### Getting subassemblies with an FBX

Noko deduces them from the way you name and organize your objects before exporting:

1. **Put your parts in groups (components)**: a group "Cabinet_1" becomes a subassembly. Its automatically numbered copies ("Cabinet_1", "Cabinet_2") form only one.
2. **Or number your parts** with the hundred of the subassembly: `101_Side`, `102_Rail`, `201_Top`… The hundred gives the subassembly (100, 200…).
3. Parts that have **neither a number nor a group** are filed under "**900 – No group**".

**Your part names are never modified** ("Fond_3", "hinge 80x45" stay as they are). Parts with the same dimensions and material are grouped on one line; without a known material, they only group once the material is set in Noko.

### Materials

**Noko only works if every part has a material in the 3D model.** It does not have to be final, but each part must match a **material type** (panel, solid wood…): this is what lets the cutting list and the nesting come out right away.

- **Missing material:** if some parts have no material at all, Noko **does not import the file** and says so in red under the "Open a file" button, with the list of the parts concerned. If a project is already open, it is kept and the message is scrolled into view. Assign a material to every part in your 3D software, then import the file again.
- **Recognized materials:** Noko **interprets the name** of each material, ignoring accents, capitals, hyphens and underscores, in French and in English and with common abbreviations: "CP" or "plywood", "MDF" or "medium", "melamine", "Oak", "Pine", "Birch"… A panel word wins over a species ("CP oak" is a panel, "Oak" is solid wood). The material is then classified as **panel** or **solid wood** automatically. The database covers common species (white, blue, yellow and red oak, ash, maple, sycamore, American walnut / US walnut, Douglas fir, pine, fir…), their English and Latin names, and panels (particleboard, okoume / poplar plywood, oak- or ash-veneered, blockboard, MDF…); plurals are accepted.
- **Materials not taken into account:** a material that has nothing to do with wood (glass, mirror, metal, plastic, fabric, a colour such as "Black"…) or that Noko does not recognize is **excluded** from the cutting list, the nesting and the exports. It stays listed, in red with a ghost, to alert you to a possible assignment mistake (see [Stock materials](#window-stock-materials) and [Cutting list](#window-cutting-list)). To include it, rename it in your 3D model with a known material name, then import again.
- **FBX:** accents in names are sometimes lost on export ("Ch_ne", "M_la"); Noko recovers them. A simple modeler appearance ("Steel – Satin", "FrontColor") is not a material.

## The top bar

| Item | Purpose |
|---|---|
| <img src="img/icones/refresh.svg" width="22" height="22" alt="" align="center"> **Reload project** | Rereads the original file to update the project after a change in your 3D software. |
| <img src="img/icones/open.svg" width="22" height="22" alt="" align="center"> **Open a file** | Opens another file. |
| <img src="img/icones/save.svg" width="22" height="22" alt="" align="center"> **Export** | Green button: opens a window where you enter **your details** (company, contact, phone, email, address) and then choose the export: **Noko project** <img src="img/icones/buche.svg" width="16" height="16" alt="" align="center"> (a `.noko` file containing the whole project), **PDF** <img src="img/icones/pdf.svg" width="16" height="16" alt="" align="center">, **Dispano** or **Jean Hue & Socoda** <img src="img/icones/xls.svg" width="16" height="16" alt="" align="center"> (Excel sheets). |
| <img src="img/icones/github.svg" width="22" height="22" alt="" align="center"> **Feedback & bugs** | Opens the GitHub tracker to report a problem. |
| <img src="img/icones/trash.svg" width="22" height="22" alt="" align="center"> **Clear** | Empties the current project. |
| <img src="img/icones/sun.svg" width="22" height="22" alt="" align="center"> <img src="img/icones/moon.svg" width="22" height="22" alt="" align="center"> **Sun / moon** | Switches between light and dark mode. |
| **FR / EN** | Switches the interface (and the PDF) between French and English. |

While no project is open, buttons that make no sense are hidden or greyed out.

## Window: Settings

General settings of the project.

**General information**
- **Project**: project name (it is also used to name exported files).
- **Client**: shown on the PDF cover page.
- **Date**: date of the document.
- **Units**: metric (mm) or imperial (in) selector. *The interface is ready; conversion is coming soon.*

**Panels**
- **Kerf**: thickness of the saw cut, removed between two parts in the nesting.
- **Trim**: edge of each panel left unused.
- **Oversize**: allowance added to the finished length and width of each panel part to obtain the cutting dimensions.
- **Cut type**: **Guillotine** (default) cuts along the length of the panel, then across its width, which is the easiest to follow at the saw; **Free** may also cut a slice first and then continue in the other direction on one part only, and is only kept if it saves panels or material. Click the button to switch; the choice is remembered and saved in the `.noko`.

**Solid wood**
- **Width** and **Length**: allowances added to the finished dimensions of a solid wood part.
- **Thickness**: finished thickness + this value, rounded up to the next standard thickness (18, 22, 27, 34, 41, 45, 54 mm…).
- **Loss** (%, 25 by default): extra loss on solid wood (defects, knots, cutting offcuts), added to the purchased volume for the price estimate. It does not change the cutting list or the panels. Rule of thumb: 30–50% total waste between rough board and finished part is common in cabinetmaking.

## Window: 3D preview

Visualization of the project, using the parts and their colors.

- **Rotate**: left click (or one finger) and drag.
- **Pan**: right click (or two fingers).
- **Zoom**: wheel (or pinch).
- **Recenter**: double-click.
- **Isometric / perspective** <img src="img/icones/cube-iso.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/persp.svg" width="18" height="18" alt="" align="center">: button at the bottom right. The view opens in perspective, with a 65 mm focal length.
- **Colors by subassembly / by material** <img src="img/icones/ensembles.svg" width="18" height="18" alt="" align="center">: second button, to change how parts are colored.
- The **legend** shows the color of each subassembly. Parts with grain show thin lines to indicate the grain direction.
- When you hover or select a line of the cutting list, the corresponding part is highlighted in the view.
- When you scroll down, the preview becomes a small floating window: you can move it, resize it, and show or hide its legend with the list button.

## Window: Summary

The *Summary*, *Stock materials* and *Cutting list* windows collapse with the small arrow at their top right.

Key figures of the project: number of **parts**, **subassemblies** and **materials**, then, once the nesting is calculated, the number of **panels to buy**, the **share of material used** and, if you entered prices, the **estimated total excl. tax**.

**Estimate excl. tax.** For **panels**, Noko counts each whole sheet bought minus the **reusable offcuts** (at least 300 mm on each side): the trimmed edge, saw kerfs and small offcuts, which you cannot reuse on another project, are therefore charged to the project. For **solid wood**, the volume is increased by the **loss** set in the Settings. The table shows, per material and thickness, the quantity counted and the cost.

## Window: Stock materials

List of the panels and solid wood **taken from the project**: one line per material, thickness and format. You do not add or delete any: the list follows the parts of the model.

- **Rename a material**: edit its name directly on the line. All the parts concerned take the new name in the cutting list, and parts regroup if needed.
- **Type**: click the icon of the line (panel <img src="img/icones/panneau.svg" width="18" height="18" alt="" align="center"> or solid wood <img src="img/icones/massif.svg" width="18" height="18" alt="" align="center">) to change a material's type, for example for a name Noko could not classify.
- **Panels**: **length** and **width** (the purchased format), **quantity** (empty = unlimited stock), **grain direction** and **price excl. tax** per m². The **thickness cannot be edited**: it comes from the parts. The price is set **per material and thickness**. A panel whose parts are all hidden (eye) disappears from this list, and the total excl. tax is recalculated.
- **Panel grain direction**: <img src="img/icones/fil-aucun.svg" width="18" height="18" alt="" align="center"> *none*, <img src="img/icones/fil-long.svg" width="18" height="18" alt="" align="center"> *long* or <img src="img/icones/fil-court.svg" width="18" height="18" alt="" align="center"> *short*. Click the active option again to go back to "none".
- Several formats can exist for the same material: Noko uses them as efficiently as possible. The formats you enter are remembered in your browser.
- **Solid wood**: it is not part of the nesting; the plank thickness is the commercial thickness above the finished thickness (see the oversizes in Settings), not editable, and the price is set per m³, **per species and plank thickness** (27 mm ash and 80 mm ash each have their own price). A species whose parts are all hidden disappears from the list.
- **Material not taken into account** (glass, colour, unknown material): the line is red with a ghost and cannot be edited; a tooltip explains that it is included neither in the cutting list nor in the nesting.

### Edges

As soon as an edge is enabled on a part, an **Edges** block appears under the materials list. It defines the project's **edge types**, numbered 1, 2, 3…

- Each type has a **type** (ABS, PVC, Wood, Laminate, Melamine…), a **thickness**, a **colour / species** and a **price excl. tax per linear metre**. The Type and Thickness fields open a dropdown; the suggested thickness depends on the chosen type (common edges: ABS 0.4 to 3 mm, PVC 1 and 2 mm, wood 0.6 to 2 mm, laminate 0.55 to 3 mm).
- A type missing its type or thickness is shown in red, and its badge gets a red ring in the cutting list.
- **New edge** opens the list of types, creates the row, then offers the thicknesses. The project starts with an empty list on every new import; a `.noko` file reopens its own types.

## Window: Cutting list

The heart of the tool: the list of all parts, grouped by **subassembly** (for example "100 – Cabinet 1").

**Subassembly banner**
- Number and name of the subassembly, number of parts.
- **Eye** <img src="img/icones/eye.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/eye-off.svg" width="18" height="18" alt="" align="center">: shows or hides the whole subassembly (a hidden subassembly appears neither in the PDF nor in supplier sheets, and no longer enters the nesting).
- **Arrow** <img src="img/icones/chev.svg" width="18" height="18" alt="" align="center">: collapses or expands the subassembly.

**A part line**
- **Ref** (reference), **Description**, **Qty** (quantity), **Material** (the icon shows panel <img src="img/icones/panneau.svg" width="18" height="18" alt="" align="center"> or solid wood <img src="img/icones/massif.svg" width="18" height="18" alt="" align="center">).
- **Len. / Wid. / Th.**: finished dimensions.
- **Len. + / Wid. + / Th. +**: cutting dimensions, with the oversize from the settings.
- Material quantity: m³ for solid wood, m² for panels, linear meters for edging.
- **Grain**: three options — <img src="img/icones/fil-aucun.svg" width="18" height="18" alt="" align="center"> *free* (90° rotation allowed), <img src="img/icones/fil-long.svg" width="18" height="18" alt="" align="center"> *grain along length*, <img src="img/icones/fil-court.svg" width="18" height="18" alt="" align="center"> *grain along width*. Click the active option again to go back to "free".
- **Edges**: four buttons <img src="img/icones/ch-av.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/ch-ar.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/ch-g.svg" width="18" height="18" alt="" align="center"> <img src="img/icones/ch-d.svg" width="18" height="18" alt="" align="center"> **Fr / Bk / L / R** (front, back, left, right) to switch on or off independently. Front and back are the two sides of the first dimension, left and right the two sides of the second. A **numbered badge** to the right of the four buttons shows the part's edge type (click: change type, create a new type, or fill in a type "to define" in Stock materials). Edges are copied as-is on supplier sheets.
- **Notes**: free text, copied into the PDF.
- **Eye**: hides the part (it disappears from the PDF, the exports and the nesting).
- For **solid wood parts**, the grain direction is *long* or *short*; there are no edges.

**What you can edit, what comes from the model**
- **Names, quantities, dimensions and materials** come from the 3D model: they are not entered in the list. To change them, edit your model then **reload the project** (the settings made in Noko are carried over to the parts that still exist). Only a **material's name** can be renamed, from [Stock materials](#window-stock-materials).
- You set in the list: the **grain direction**, the **edges**, the **notes** and the **eye** (hide).

**Parts not taken into account**
- A part whose material has nothing to do with wood, or is not recognized, is **greyed in red** over its whole line, hidden (crossed-out eye) and excluded from the cutting list of the PDF, from the exports and from the nesting. The eye does not bring it back while the material stays unknown. A tooltip on hover explains it: if a part shows up like this, check the material assigned in your model.

## Window: Nesting

For each panel material, Noko calculates the **placement of parts on panels**, taking into account the kerf, the trim, the grain direction, the allowed rotation and the maximum strip width (rip fence).

Cuts are always **guillotine** cuts (edge to edge). Noko first tries the classic "strips along the length, then slices", then a **free** guillotine: you can first cut a slice, take parts out of it, then continue lengthwise on the other part. The free layout is only kept if it saves panels or material.

- Each **panel** is drawn with its numbered parts, its offcuts and its usage rate. Lines show the panel's grain direction.
- Panel header: dimensions, number of parts, price if any.
- Hovering a panel or a part highlights it in the 3D preview.
- **Solid wood** parts are not part of the nesting: they are counted by volume.

## Exports: project, PDF and suppliers

**Export** window: your details are stored only in your browser; they are used on supplier sheets, and the company name appears at the top left of every PDF page.


- **Export Noko project**: see the next section.
- **Export as PDF**: a complete document — cover page (project, client, date), cutting list, nesting panel by panel, summary. The PDF summary page mirrors the on-screen one: key figures, panels to buy and the estimate table excl. tax (panels in m², solid wood in m³ including the loss). In the cutting list, each part with edging shows the numbered badge of its edge type, and the “Materials to source” table also lists the edges used in the project (type, colour, thickness). The PDF follows the language selected in the tool.
- **Export for supplier**: an Excel (.xlsx) sheet in the format expected by the cutting supplier. Available suppliers: **Dispano** and **Jean Hue & Socoda**. Edges and notes are carried over to the file. One designation per line (that of the first part in a group of identical parts). The **panel reference** is left for you to fill in, and so is the **edge reference** for Dispano (banded sides are marked with a cross). For **Jean Hue & Socoda**, the **edge letter** (F, G, N, B, E, T) is deduced from the chosen edge type and thickness, and the colour is carried over; Noko flags approximate or missing matches. These sheets are currently in French.

File names reuse the project name.

## Saving and reopening a project (.noko)

**Export Noko project** downloads a `project-name.noko` file. It contains everything: parts and their settings (edges, grain direction, hidden lines), stock panels, settings, the 3D model and the position of the view. To resume your work, simply drop this file into Noko.

Older `.tori` files can still be opened.

## On a phone

Noko can be used on mobile:

- The menu (three lines) gathers the buttons of the top bar; the sun / moon and FR / EN switches remain accessible.
- The **3D preview** is shown first.
- Lists are **compact**: each part fits on one line (reference, name, quantity, material type); tap the line to **expand** it and edit all its settings.
- The nesting is not yet optimized for phones.

## FAQ

**Are my files sent anywhere?** No, everything is calculated in your browser.

**Why do my panel formats come back by themselves?** The formats you enter are remembered in your browser; clear the site data to forget them.

**An export button does nothing.** Reload the page while clearing the cache, then try again. If the problem persists, [open an issue](https://github.com/AtelierTori/ateliertori-site/issues) mentioning your browser.

**Can I use Noko for a project that is not in 3D?** Not for now: free entry of parts is set aside. It may come back depending on contributions and feedback on the project.

**Why is my file refused?** Some parts have no material. Assign one to every part in your 3D model (even a provisional one), then import again (see [Materials](#materials)).

**Why is a part greyed in red in the cutting list?** Its material (glass, colour, unknown name…) is not taken into account: it appears neither in the exports nor in the nesting. Fix the material name in your model if it is a mistake.

**Can I use inches?** A file saved in inches is converted correctly on import. A full inch mode (inputs and cutting list in fractions) is planned.

## Contributing to the documentation

Did you write a tutorial, a tip, an annotated screenshot, or spot a mistake? Thank you!

- Open an [issue](https://github.com/AtelierTori/ateliertori-site/issues) to suggest a topic or report an error.
- Or propose a change to this file (`docs/noko.en.md`) directly through a *pull request*: edit the file on GitHub (pencil icon), then "Propose changes".
- Tutorials (text, images, video) can be attached to this guide as a link in a "Community tutorials" section.

### Community tutorials

*(coming soon — add yours!)*
