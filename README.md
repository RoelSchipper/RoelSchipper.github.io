# Interactive tools · Roel Schipper

Small interactive web tools for teaching and exploring structural design.
Live site: https://roelschipper.github.io/

## Structure

```
index.html          overview page (reads tools.json)
tools.json          one entry per tool: folder, title, category, description, context
thumbs/<folder>.svg card image (a screenshot wrapped in SVG; a .jpg works too if you change the extension in index.html)
<folder>/index.html the tool itself (one self-contained HTML file)
lib/                shared libraries (three.js 0.128.0, used by the 3D tools via ../lib/three-0.128.0/)
```

## Adding a tool

1. Make a new folder, e.g. `my-new-tool/`, and put the tool's HTML in it as `index.html`.
2. Add a screenshot as `thumbs/my-new-tool.svg` (16:10). Easiest: ask Claude to make it.
3. Give the tool a link back to the start page: copy the `<a href="../" id="site-home" …>Home</a>` snippet from the bottom of an existing tool's `index.html` (just before `</body>`).
4. Add an entry to `tools.json` (copy an existing one and change the fields).
   The `category` decides the filter button it appears under.

The site updates about a minute after the change is committed to `main`.
