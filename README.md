# BNITZ articles

1. Install Python 3 and Pandoc (`brew install python pandoc` on macOS).
2. In Grok Build, write `_articles/my-post.md`. Start with `# Title` and use `![Alt text](../media/image.png)` for images.
3. Run `./article preview my-post` from the repo root and open the printed URL. Saves and autosaves refresh the browser. Stop with Ctrl+C.
4. Run `./article build my-post` to generate `articles/my-post.html`. Keep editing the Markdown and rebuild as needed.

## Footnotes

```md
A sentence.[^1]

[^1]: Note text.
```
