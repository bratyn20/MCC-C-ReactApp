function TreeNode({
  node,
  editingId,
  addingId,
  editName,
  newNodeName,
  onStartEdit,
  onStartAdd,
  onSaveEdit,
  onCancelEdit,
  onCancelAdd,
  onAddNode,
  onDeleteNode,
  setEditName,
  setNewNodeName,
}) {
  const isEditing = editingId === node.id;
  const isAdding = addingId === node.id;

  let nodeContent;

  if (isEditing) {
    nodeContent = (
      <div className="edit-form">
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="edit-input"
          autoFocus
        />
        <button onClick={() => onSaveEdit(node.id)} className="btn save-btn">
          ✓
        </button>
        <button onClick={onCancelEdit} className="btn cancel-btn">
          ✕
        </button>
      </div>
    );
  } else if (isAdding) {
    nodeContent = (
      <div className="node-display">
        <span className="node-name">{node.name}</span>
        <div className="edit-form">
          <input
            type="text"
            value={newNodeName}
            onChange={(e) => setNewNodeName(e.target.value)}
            className="add-input"
            autoFocus
          />
          <button onClick={() => onAddNode(node.id)} className="btn save-btn">
            ✓
          </button>
          <button onClick={onCancelAdd} className="btn cancel-btn">
            ✕
          </button>
        </div>
      </div>
    );
  } else {
    nodeContent = (
      <div className="node-display">
        <span className="node-name">{node.name}</span>
        <div className="node-actions">
          <button
            onClick={() => onStartEdit(node.id, node.name)}
            className="btn edit-btn"
          >
            ✏️
          </button>
          <button
            onClick={() => onDeleteNode(node.id)}
            className="btn delete-btn"
          >
            🗑️
          </button>
          <button onClick={() => onStartAdd(node.id)} className="btn add-btn">
            ➕
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="tree-node">
      <div className="node-content">{nodeContent}</div>

      {node.children.length > 0 && (
        <div className="children">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              editingId={editingId}
              addingId={addingId}
              editName={editName}
              newNodeName={newNodeName}
              onStartEdit={onStartEdit}
              onStartAdd={onStartAdd}
              onSaveEdit={onSaveEdit}
              onCancelEdit={onCancelEdit}
              onCancelAdd={onCancelAdd}
              onAddNode={onAddNode}
              onDeleteNode={onDeleteNode}
              setEditName={setEditName}
              setNewNodeName={setNewNodeName}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TreeNode;
