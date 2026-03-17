// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`
        cursor-grab flex items-center justify-center 
        min-w-[80px] h-[36px] px-4 
        rounded-lg 
        bg-[#1c0836] border border-purple-800/80
        shadow-sm shadow-purple-900/20
        text-sm font-medium text-gray-200
        transition-all duration-200 hover:scale-105 hover:bg-[#2d0d57] hover:border-purple-600 hover:shadow-purple-500/30
      `}
      onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
      >
          <span>{label}</span>
      </div>
    );
  };