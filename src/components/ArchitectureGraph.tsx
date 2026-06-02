import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, ZoomIn, ZoomOut, Filter, Info, ChevronRight, LayoutGrid, Check } from 'lucide-react';
import { useAppContext } from '../AppContext';

interface Node {
  id: string;
  label: string;
  type: 'service' | 'component' | 'context' | 'db';
  x: number;
  y: number;
  status: 'healthy' | 'warning' | 'error';
}

interface Edge {
  source: string;
  target: string;
  type: 'depends_on' | 'data_flow';
}

const mockNodes: Node[] = [
  { id: 'app', label: 'AppRoot', type: 'component', x: 400, y: 100, status: 'healthy' },
  { id: 'auth', label: 'AuthContext', type: 'context', x: 250, y: 250, status: 'warning' },
  { id: 'api', label: 'ApiService', type: 'service', x: 550, y: 250, status: 'healthy' },
  { id: 'dash', label: 'Dashboard', type: 'component', x: 400, y: 400, status: 'healthy' },
  { id: 'db', label: 'LocalDb', type: 'db', x: 700, y: 400, status: 'healthy' },
  { id: 'store', label: 'StateStore', type: 'context', x: 100, y: 400, status: 'error' },
];

const mockEdges: Edge[] = [
  { source: 'app', target: 'auth', type: 'depends_on' },
  { source: 'app', target: 'api', type: 'depends_on' },
  { source: 'auth', target: 'dash', type: 'depends_on' },
  { source: 'api', target: 'dash', type: 'data_flow' },
  { source: 'api', target: 'db', type: 'data_flow' },
  { source: 'auth', target: 'store', type: 'depends_on' },
];

export function ArchitectureGraph() {
  const { targetNodeId, setTargetNodeId, showToast } = useAppContext();
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showFilter, setShowFilter] = useState(false);
  const [hiddenTypes, setHiddenTypes] = useState<Set<string>>(new Set());

  // Simulate "mapping" process
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSimulating(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Sync target node from context
  useEffect(() => {
    if (targetNodeId) {
      setSelectedNode(targetNodeId);
      setTargetNodeId(null);
    }
  }, [targetNodeId, setTargetNodeId]);

  const getNodeColor = (type: string, status: string) => {
    if (status === 'warning') return 'border-amber-200 bg-amber-50 text-amber-700';
    if (status === 'error') return 'border-red-200 bg-red-50 text-red-700';
    
    switch (type) {
      case 'context': return 'border-gray-300 bg-gray-50 text-gray-700';
      case 'service': return 'border-black bg-white text-black font-medium';
      case 'db': return 'border-gray-200 bg-white text-gray-600';
      default: return 'border-gray-200 bg-white text-gray-800';
    }
  };

  const visibleNodes = mockNodes.filter(n => !hiddenTypes.has(n.type));
  const visibleEdges = mockEdges.filter(e => 
    visibleNodes.some(n => n.id === e.source) && visibleNodes.some(n => n.id === e.target)
  );

  const toggleFilter = (type: string) => {
    const newHidden = new Set(hiddenTypes);
    if (newHidden.has(type)) newHidden.delete(type);
    else newHidden.add(type);
    setHiddenTypes(newHidden);
  };

  const handleExport = () => {
    showToast('Graph exported as architecture.svg', 'success');
  };

  return (
    <div className="flex flex-col h-full overflow-hidden relative bg-white">
      {/* Top Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white z-10 shrink-0">
        <div className="flex items-center gap-2">
          <LayoutGrid className="w-5 h-5 text-gray-400" />
          <h2 className="text-lg font-medium text-black">Dependency Graph</h2>
          {isSimulating && (
            <span className="ml-3 px-2 py-0.5 rounded text-[10px] font-mono bg-gray-100 text-gray-600 border border-gray-200 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" />
              MAPPING REPO...
            </span>
          )}
        </div>
        <div className="flex gap-2 items-center relative">
          <span className="text-[10px] font-mono text-gray-500 mr-2 border border-gray-200 px-1.5 py-0.5 rounded">{Math.round(zoomLevel * 100)}%</span>
          <button onClick={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.1))} className="p-1.5 text-gray-400 hover:text-black rounded hover:bg-gray-50 border border-transparent hover:border-gray-200 transition">
            <ZoomOut className="w-4 h-4" />
          </button>
          <button onClick={() => setZoomLevel(Math.min(2, zoomLevel + 0.1))} className="p-1.5 text-gray-400 hover:text-black rounded hover:bg-gray-50 border border-transparent hover:border-gray-200 transition">
            <ZoomIn className="w-4 h-4" />
          </button>
          
          <div className="w-px h-6 bg-gray-200 mx-1 self-center" />
          
          <div className="relative">
            <button 
              onClick={() => setShowFilter(!showFilter)} 
              className={`p-1.5 rounded border transition ${showFilter ? 'bg-gray-100 border-gray-300 text-black' : 'text-gray-400 hover:text-black hover:bg-gray-50 border-transparent hover:border-gray-200'}`}
            >
              <Filter className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {showFilter && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-50"
                >
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-2 mt-1">Filter Node Types</h4>
                  {['component', 'context', 'service', 'db'].map(type => (
                    <label key={type} className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${!hiddenTypes.has(type) ? 'bg-black border-black text-white' : 'border-gray-300'}`}>
                        {!hiddenTypes.has(type) && <Check className="w-3 h-3" />}
                      </div>
                      <input type="checkbox" checked={!hiddenTypes.has(type)} onChange={() => toggleFilter(type)} className="sr-only" />
                      <span className="text-sm text-gray-700 capitalize">{type}</span>
                    </label>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <button onClick={handleExport} className="flex items-center gap-2 text-xs font-medium bg-white hover:bg-gray-50 px-3 py-1.5 border border-gray-200 rounded text-black transition ml-2 shadow-sm">
            <Download className="w-3.5 h-3.5" /> Export SVG
          </button>
        </div>
      </div>

      {/* Graph Area */}
      <div className="flex-1 relative overflow-hidden" 
        onClick={() => {
          setSelectedNode(null);
          if (showFilter) setShowFilter(false);
        }}>
        {/* Grid Background */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#E5E7EB 1px, transparent 1px)', backgroundSize: '24px 24px', backgroundPosition: 'center' }} />

        <div className="absolute inset-0 origin-center transition-transform duration-300" style={{ transform: `scale(${zoomLevel})` }}>
          {/* Edges */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {visibleEdges.map((edge, i) => {
              const source = visibleNodes.find(n => n.id === edge.source);
              const target = visibleNodes.find(n => n.id === edge.target);
              if (!source || !target) return null;
              
              const isHighlighted = selectedNode === source.id || selectedNode === target.id;
              const opacity = selectedNode ? (isHighlighted ? 1 : 0.1) : 0.4;
              const strokeColor = edge.type === 'data_flow' ? '#D1D5DB' : '#111827';
              const strokeWidth = selectedNode && isHighlighted ? 2 : 1;

              return (
                <motion.line
                  key={i}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity }}
                  transition={{ duration: 1.5, ease: "easeInOut", delay: isSimulating ? i * 0.2 : 0 }}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={edge.type === 'data_flow' ? '4 4' : 'none'}
                />
              );
            })}
          </svg>

          {/* Nodes */}
          {visibleNodes.map((node, i) => {
            const isSelected = selectedNode === node.id;
            const isFaded = selectedNode && !isSelected && !visibleEdges.some(e => 
              (e.source === node.id && e.target === selectedNode) || 
              (e.target === node.id && e.source === selectedNode)
            );

            return (
              <motion.div
                key={node.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: 1, 
                  opacity: isFaded ? 0.3 : 1 
                }}
                transition={{ type: 'spring', delay: isSimulating ? i * 0.15 : 0 }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 z-10`}
                style={{ left: node.x, top: node.y }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedNode(isSelected ? null : node.id);
                  if (showFilter) setShowFilter(false);
                }}
              >
                <div className={`
                  flex items-center gap-2 px-4 py-2 border rounded-lg shadow-sm
                  ${getNodeColor(node.type, node.status)}
                  ${isSelected ? 'ring-2 ring-black ring-offset-2 ring-offset-white shadow-md' : 'hover:border-gray-400'}
                `}>
                  {node.status === 'error' && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />}
                  {node.status === 'warning' && <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full" />}
                  <span className="font-mono text-sm tracking-tight">{node.label}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Sidebar for Selection Context */}
      <AnimatePresence>
      {selectedNode && (
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          className="absolute top-0 right-0 bottom-0 w-80 bg-white border-l border-gray-200 shadow-sm z-20 flex flex-col"
        >
          <div className="p-5 border-b border-gray-200 flex justify-between items-start bg-gray-50">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-medium text-lg text-black">{mockNodes.find(n => n.id === selectedNode)?.label}</h3>
                {mockNodes.find(n => n.id === selectedNode)?.status === 'error' && (
                  <span className="px-1.5 rounded text-[10px] uppercase font-bold bg-red-50 text-red-600 border border-red-100">Broken Link</span>
                )}
                {mockNodes.find(n => n.id === selectedNode)?.status === 'warning' && (
                  <span className="px-1.5 rounded text-[10px] uppercase font-bold bg-amber-50 text-amber-700 border border-amber-100">Warning</span>
                )}
              </div>
              <p className="text-xs text-gray-500 font-mono">src/components/{mockNodes.find(n => n.id === selectedNode)?.label}.tsx</p>
            </div>
            <button 
              onClick={() => setSelectedNode(null)}
              className="text-gray-400 hover:text-black transition p-1 hover:bg-gray-200 rounded"
            >
              &times;
            </button>
          </div>
          
          <div className="p-5 flex-1 overflow-y-auto space-y-6">
            <div>
              <h4 className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                <Info className="w-3.5 h-3.5" /> Detail
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                This {mockNodes.find(n => n.id === selectedNode)?.type} is a core part of the application infrastructure. It interacts with {visibleEdges.filter(e => e.source === selectedNode || e.target === selectedNode).length} other entities.
              </p>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Dependencies</h4>
              <ul className="space-y-2">
                {visibleEdges.filter(e => e.source === selectedNode).map(e => (
                  <li key={e.target} className="flex items-center justify-between text-sm bg-white p-2 rounded border border-gray-200 shadow-sm">
                    <span className="font-mono text-gray-800">{mockNodes.find(n => n.id === e.target)?.label}</span>
                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{e.type.replace('_', ' ')}</span>
                  </li>
                ))}
                {visibleEdges.filter(e => e.source === selectedNode).length === 0 && (
                  <li className="text-sm text-gray-400 italic bg-gray-50 p-2 rounded border border-gray-100">No outgoing dependencies.</li>
                )}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Used By</h4>
              <ul className="space-y-2">
                {visibleEdges.filter(e => e.target === selectedNode).map(e => (
                  <li key={e.source} 
                      onClick={() => setSelectedNode(e.source)}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-black hover:bg-gray-50 border border-transparent hover:border-gray-200 cursor-pointer transition p-2 rounded">
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                    <span className="font-mono">{mockNodes.find(n => n.id === e.source)?.label}</span>
                  </li>
                ))}
                {visibleEdges.filter(e => e.target === selectedNode).length === 0 && (
                  <li className="text-sm text-gray-400 italic p-2">Not referenced internally.</li>
                )}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
