//// MDViewer for Nova
//
//   main.js
//   MDViewer.novaextension
//
//   Created by Josha Chapman-Dodson on 12/3/26
//   Inspired by Marked for Nova by John Fieber.


exports.activate = function () {
  nova.subscriptions.add(
    nova.commands.register("mdviewer.openInMDViewer", openInMDViewer)
  );
};

// Runs: open -b com.mdviewer.app <document>
function openInMDViewer(editor) {
  const process = new Process("/usr/bin/open", {
    args: ["-b", "com.mdviewer.app", editor.document.path],
  });

  const errors = [];
  process.onStderr((line) => errors.push(line.trim()));
  process.onDidExit((status) => {
    if (status !== 0) {
      nova.workspace.showErrorMessage(
        "Couldn't open in MDViewer:\n\n" + errors.join("\n")
      );
    }
  });

  process.start();
}
