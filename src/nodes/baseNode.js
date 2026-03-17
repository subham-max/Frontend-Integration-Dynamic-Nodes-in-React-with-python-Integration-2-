import { useState, useEffect, useRef, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import clsx from 'clsx';

export const BaseNode = ({
  id,
  data,
  config
}) => {
  const {
    title,
    fields = [],
    handles = [],
    customContent,
  } = config;

  const [fieldValues, setFieldValues] = useState(() => {
    const initial = {};
    fields.forEach(field => {
      const defaultValue = typeof field.default === 'function' ? field.default(id) : (field.default || '');
      initial[field.name] = data?.[field.name] || defaultValue;
    });
    return initial;
  });

  const textareaRefs = useRef({});

  // Auto-resize
  useEffect(() => {
    Object.keys(textareaRefs.current).forEach(fieldName => {
      const textarea = textareaRefs.current[fieldName];
      if (textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = `${textarea.scrollHeight}px`;
      }
    });
  }, [fieldValues]);

  // dynamic
  const dynamicHandles = useMemo(() => {
    if (config.getDynamicHandles) {
      return config.getDynamicHandles(id, fieldValues);
    }
    return [];
  }, [id, fieldValues, config]);

  const allHandles = [...handles, ...dynamicHandles];

  
  const handlesByPosition = useMemo(() => {
    const groups = {};
    allHandles.forEach(h => {
      if (!groups[h.position]) groups[h.position] = [];
      groups[h.position].push(h);
    });
    return groups;
  }, [allHandles]);

  const handleFieldChange = (fieldName) => (e) => {
    const value = e.target.value;
    setFieldValues(prev => ({ ...prev, [fieldName]: value }));
    if (data?.onFieldChange) {
      data.onFieldChange(fieldName, value);
    }
  };

  return (
    <div 
      className="relative rounded-lg bg-[#200542]/80 backdrop-blur-md border border-purple-800/80 shadow-2xl overflow-hidden transition-all duration-300 hover:border-purple-500/80 group"
      style={{ width: config.autoWidth ? 'auto' : '320px', minWidth: '200px' }}
    >
      {/* Node Header */}
      <div className="px-5 py-3 bg-[#3b096b] border-b border-purple-800/50 flex items-center justify-between">
        <div className="font-semibold text-sm text-gray-100 uppercase tracking-wider">
          {title}
        </div>
      </div>

      {Object.entries(handlesByPosition).map(([pos, posHandles]) => (
        posHandles.map((handle, index) => {
          const total = posHandles.length;
          const percentage = handle.style?.top || `${(index + 1) * (100 / (total + 1))}%`;
          
          return (
            <div
              key={`${handle.id}-${index}`}
              className="absolute left-0 right-0 w-full"
              style={{ top: percentage, height: 0 }}
            >
              <Handle
                type={handle.type}
                position={handle.position}
                id={handle.id.replace('{id}', id)}
                className={clsx(
                  handle.position === Position.Left && "-ml-1.5",
                  handle.position === Position.Right && "-mr-1.5",
                  handle.position === Position.Top && "-mt-1.5",
                  handle.position === Position.Bottom && "-mb-1.5"
                )}
                style={{ ...handle.style, top: 0 }}
              />
              {handle.label && (
                <div
                  className={clsx(
                    "absolute -translate-y-1/2 text-[10px] font-medium text-purple-300/80 whitespace-nowrap pointer-events-none",
                    handle.position === Position.Left ? "left-4 text-left" : "right-4 text-right"
                  )}
                  style={{ top: 0 }}
                >
                  {handle.label}
                </div>
              )}
            </div>
          );
        })
      ))}
      
    
      <div className="p-5 flex flex-col gap-4">
        {fields.length > 0 && (
          <div className="flex flex-col gap-3">
            {fields.map(field => (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5 block">
                  {field.label || field.name}:
                </label>
                {field.type === 'select' ? (
                  <div className="relative mt-1.5">
                    <select
                      className="w-full px-3 py-2.5 rounded-lg bg-[#15022e] border border-purple-900/40 text-sm text-gray-200 
                                 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500 transition-all appearance-none cursor-pointer font-normal"
                      value={fieldValues[field.name]}
                      onChange={handleFieldChange(field.name)}
                    >
                      {field.options.map((option, idx) => (
                        <option key={`${option}-${idx}`} value={option} className="bg-[#15022e] text-gray-200">{option}</option>
                      ))}
                    </select>
                  </div>
                ) : field.type === 'textarea' ? (
                  <textarea
                    ref={el => textareaRefs.current[field.name] = el}
                    className="w-full mt-1.5 px-3 py-2.5 rounded-lg bg-[#15022e] border border-purple-900/40 text-sm text-gray-200 
                               focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500 transition-all font-normal placeholder-gray-600 resize-none overflow-hidden"
                    value={fieldValues[field.name]}
                    onChange={handleFieldChange(field.name)}
                    placeholder={`Enter ${field.label ? field.label.toLowerCase() : field.name.toLowerCase()}...`}
                    rows={1}
                  />
                ) : (
                  <input
                    className="w-full mt-1.5 px-3 py-2.5 rounded-lg bg-[#15022e] border border-purple-900/40 text-sm text-gray-200 
                               focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500 transition-all font-normal placeholder-gray-600"
                    type={field.type || 'text'}
                    value={fieldValues[field.name]}
                    onChange={handleFieldChange(field.name)}
                    placeholder={`Enter ${field.label ? field.label.toLowerCase() : field.name.toLowerCase()}...`}
                  />
                )}
              </div>
            ))}
          </div>
        )}
        
        
        {customContent && (
          <div className="text-xs text-gray-400 bg-[#0B0F19]/50 p-3 rounded-lg border border-purple-900/40">
            {customContent}
          </div>
        )}

        
        {config.footerAction && (
          <div className="pt-2 border-t border-purple-800/30">
            {typeof config.footerAction === 'function' ? config.footerAction(id) : config.footerAction}
          </div>
        )}
      </div>
    </div>
  );
};