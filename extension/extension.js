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
      relativePath: vscode.workspace.asRelativePath(doc.uri),
      absolutePath: doc.uri.fsPath,
    };
  };

  // 只看主选区；光标没有选中内容时取光标所在行。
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

  // 只产出「路径:起始行-结束行」，不附带选中代码；末尾不带换行，
  // 否则终端 agent 会把粘贴边界处的换行当作回车提前提交。
  let buildReference = function (editor, useAbsolutePath = false) {
    let state = getEditorState(editor);
    if (!state) {
      return false;
    }

    let range = getRange(editor.selection);
    let path = useAbsolutePath ? state.absolutePath : state.relativePath;

    return `${path}:${range.start}-${range.end}`;
  };

  let toast = function (message) {
    vscode.window.setStatusBarMessage(
      "`" + message + "` is copied to clipboard",
      3000
    );
  };

  let copySelection = function (useAbsolutePath) {
    let reference = buildReference(
      vscode.window.activeTextEditor,
      useAbsolutePath
    );
    if (reference === false) {
      vscode.window.showWarningMessage(alertMessage);
      return;
    }

    vscode.env.clipboard.writeText(reference).then(() => {
      toast(reference);
    });
  };

  // The command has been defined in the package.json file
  // Now provide the implementation of the command with registerCommand
  // The commandId parameter must match the command field in package.json
  let cmdRelative = vscode.commands.registerCommand(
    "copy-line-numbers.relative",
    () => copySelection(false)
  );

  let cmdAbsolute = vscode.commands.registerCommand(
    "copy-line-numbers.absolute",
    () => copySelection(true)
  );

  context.subscriptions.push(cmdRelative, cmdAbsolute);
}
exports.activate = activate;

// this method is called when your extension is deactivated
function deactivate() {}
exports.deactivate = deactivate;
