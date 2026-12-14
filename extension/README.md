# Copy Line Numbers

Copy the current selection as AI-ready context: a file path with line range, followed by a fenced code block.

Accessible through right-click menu items in the editor window, or via the Command Palette (Ctrl+Shift+P / ⇧⌘P).

## Commands

- **Copy Line Numbers** (`copy-line-numbers.relative`)
  - Output: `relative/path/to/file:start-end` followed by a code block containing the selected lines

- **Copy Line Numbers (Absolute)** (`copy-line-numbers.absolute`)
  - Output: `absolute/path/to/file:start-end` followed by a code block containing the selected lines

Both commands copy the primary selection only. With no selection, the line under the cursor is copied. Untitled files and files outside the workspace are ignored.

### Example

#### relative path

`````markdown
src/utils/auth.js:43-46
````
function isExpired(token) {
  return token.exp <= Date.now();
}
````
`````

#### absolute path

`````markdown
/workspace/project/src/utils/auth.js:43-46
````
function isExpired(token) {
  return token.exp <= Date.now();
}
````
`````

## Attribution

This extension is modified from ezforo's **Copy Relative Path and Line Numbers** (v0.3.1).
