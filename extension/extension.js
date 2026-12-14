// The module 'vscode' contains the VS Code extensibility API
const vscode = require("vscode");

// this method is called when your extension is activated
// your extension is activated the very first time the command is executed
function activate(context) {
  let alertMessage = "File path not found!";

  let getEditorState = function (editor) {
    if (!editor) {
      return false;
    }

    let doc = editor.document;
    if (doc.isUntitled) {
      return false;
    }

    let folder = vscode.workspace.getWorkspaceFolder(doc.uri);
    if (!folder) {
      return false;
    }

    return {
      doc,
      relativePath: vscode.workspace.asRelativePath(doc.uri),
      absolutePath: doc.uri.fsPath,
    };
  };

  // 只看主选区；光标没有选中内容时复制光标所在行。
  let getRange = function (selection) {
    let startLine = selection.start.line;
    let endLine = selection.end.line;

    if (selection.isEmpty) {
      startLine = selection.active.line;
      endLine = selection.active.line;
    } else if (
      selection.end.character === 0 &&
      selection.end.line > selection.start.line
    ) {
      // 整行选择时 selection.end 会指向下一行开头，实际末行要减 1。
      endLine = selection.end.line - 1;
    }

    return { start: startLine + 1, end: endLine + 1 };
  };

  let buildBlock = function (editor, useAbsolutePath = false) {
    let state = getEditorState(editor);
    if (!state) {
      return false;
    }

    let range = getRange(editor.selection);
    let path = useAbsolutePath ? state.absolutePath : state.relativePath;

    let codeLines = [];
    for (let line = range.start; line <= range.end; line++) {
      codeLines.push(state.doc.lineAt(line - 1).text);
    }

    // 首尾不能是换行：终端 agent 会把粘贴内容边界处的换行当作回车提前提交。
    return `${path}:${range.start}-${range.end}\n\`\`\`\`\n${codeLines.join(
      "\n"
    )}\n\`\`\`\``;
  };

  let toast = function (message) {
    vscode.window.setStatusBarMessage(
      "`" + message + "` is copied to clipboard",
      3000
    );
  };

  let copySelection = function (useAbsolutePath) {
    let block = buildBlock(vscode.window.activeTextEditor, useAbsolutePath);
    if (block === false) {
      vscode.window.showWarningMessage(alertMessage);
      return;
    }

    vscode.env.clipboard.writeText(block).then(() => {
      toast(block);
    });
  };

  // The command has been defined in the package.json file
  // Now provide the implementation of the command with registerCommand
  // The commandId parameter must match the command field in package.json
  let cmdRelativeSelection = vscode.commands.registerCommand(
    "copy-line-numbers.relative",
    () => copySelection(false)
  );

  let cmdAbsoluteSelection = vscode.commands.registerCommand(
    "copy-line-numbers.absolute",
    () => copySelection(true)
  );

  context.subscriptions.push(cmdRelativeSelection, cmdAbsoluteSelection);
}
exports.activate = activate;

// this method is called when your extension is deactivated
function deactivate() {}
exports.deactivate = deactivate;
