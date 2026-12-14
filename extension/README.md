# Copy Line Numbers

Copy the file path and line range of the current selection as AI-ready context.

Accessible through right-click menu items in the editor window, or via the Command Palette (Ctrl+Shift+P / ⇧⌘P).

## Commands

- **Copy Line Numbers** (`copy-line-numbers.relative`)
  - Output: `relative/path/to/file:start-end`

- **Copy Line Numbers (Absolute)** (`copy-line-numbers.absolute`)
  - Output: `absolute/path/to/file:start-end`

Both commands copy the primary selection only. With no selection, the line under the cursor is copied. Untitled files and files outside the workspace are ignored.

### Example

#### relative path

```markdown
src/utils/auth.js:43-46
```

#### absolute path

```markdown
/workspace/project/src/utils/auth.js:43-46
```

## Attribution

This extension is modified from ezforo's **Copy Relative Path and Line Numbers** (v0.3.1).
