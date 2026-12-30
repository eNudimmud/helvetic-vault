from pathlib import Path
import os

source = Path(os.getenv("AXE", "node_modules/axe-core/axe.min.js")).read_text()


def violations(page):
    if not page.evaluate("Boolean(window.axe)"):
        page.evaluate(source + "\n;true")
    return page.evaluate("""async () => {
        const audit = await axe.run(document, { runOnly: {
            type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
        } });
        return audit.violations.map(v => [v.id, v.nodes.map(n => [n.target.join(' '), n.failureSummary])]);
    }""")
