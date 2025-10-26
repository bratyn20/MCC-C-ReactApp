import TreeNode from "./TreeNode";
import { findNode } from "../utils/treeUtils";

function TreeContainer({
  tree,
  setTree,
  editingId,
  setEditingId,
  addingId,
  setAddingId,
  editName,
  setEditName,
  newNodeName,
  setNewNodeName,
}) {
  const addNode = (parentId) => {
    if (!newNodeName.trim()) return;

    const newTree = JSON.parse(JSON.stringify(tree));
    const found = findNode(newTree, parentId);

    if (found) {
      const newNode = {
        id: Date.now(),
        name: newNodeName,
        children: [],
      };

      found.node.children.push(newNode);
      setTree(newTree);
      setNewNodeName("");
      setAddingId(null);
    }
  };

  const deleteNode = (id) => {
    if (id === tree.id) {
      alert("Нельзя удалить корневой узел");
      return;
    }

    const newTree = JSON.parse(JSON.stringify(tree));
    const found = findNode(newTree, id);

    if (found && found.parent) {
      found.parent.children = found.parent.children.filter(
        (child) => child.id !== id
      );
      setTree(newTree);
    }
  };

  const startEdit = (id, currentName) => {
    setEditingId(id);
    setEditName(currentName);
  };

  const startAdd = (id) => {
    setAddingId(id);
  };

  const saveEdit = (id) => {
    if (!editName.trim()) return;

    const newTree = JSON.parse(JSON.stringify(tree));
    const found = findNode(newTree, id);

    if (found) {
      found.node.name = editName;
      setTree(newTree);
      setEditingId(null);
      setEditName("");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
  };

  const cancelAdd = () => {
    setAddingId(null);
    setNewNodeName("");
  };

  return (
    <div className="tree-container">
      <TreeNode
        node={tree}
        editingId={editingId}
        addingId={addingId}
        editName={editName}
        newNodeName={newNodeName}
        onStartEdit={startEdit}
        onStartAdd={startAdd}
        onSaveEdit={saveEdit}
        onCancelEdit={cancelEdit}
        onCancelAdd={cancelAdd}
        onAddNode={addNode}
        onDeleteNode={deleteNode}
        setEditName={setEditName}
        setNewNodeName={setNewNodeName}
      />
    </div>
  );
}

export default TreeContainer;
