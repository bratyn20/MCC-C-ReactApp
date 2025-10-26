function AddNodeSection({ newNodeName, setNewNodeName, onAddNode }) {
  return (
    <div className="add-node-section">
      <input
        type="text"
        value={newNodeName}
        onChange={(e) => setNewNodeName(e.target.value)}
        placeholder="Введите название нового узла"
        className="add-input"
      />
      <button onClick={onAddNode} className="btn add-root-btn">
        Добавить в корень
      </button>
    </div>
  );
}

export default AddNodeSection;
