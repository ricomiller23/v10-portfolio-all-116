"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Network, Search, Loader2, Info, Building2, User, ZoomIn, ZoomOut, Maximize } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function EcosystemPage() {
  const [data, setData] = useState<{ nodes: unknown[], edges: unknown[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [selectedNode, setSelectedNode] = useState<unknown>(null);

  useEffect(() => {
    fetch("/api/ecosystem")
      .then(res => res.ok ? res.json() : null)
      .then(d => {
        if (d) {
          // Assign random initial positions for SVG layout
          const nodes = d.nodes.map((n: unknown) => ({
            ...n,
            x: 100 + Math.random() * 800,
            y: 100 + Math.random() * 600
          }));
          setData({ nodes, edges: d.edges });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col h-screen bg-[#070a10] overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-[#1B2030] flex items-center justify-between bg-[#0A0C10] z-20">
        <div>
          <h1 className="text-2xl font-black text-[#E8ECF4] flex items-center gap-3 tracking-tighter">
            Circle of Influence
            <Badge variant="outline" className="text-[10px] border-cyan-500/20 text-cyan-400 uppercase font-black">Forensic Alpha</Badge>
          </h1>
          <p className="text-sm text-[#8892A6] mt-1 font-medium italic">Mapping multi-issuer insider clusters across the OTC ecosystem</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2 text-xs text-[#8892A6] font-bold uppercase tracking-widest">
             <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
             <span>Clusters Active</span>
           </div>
           <div className="h-8 w-[1px] bg-[#1B2030] mx-2" />
           <button className="p-2 rounded-lg bg-[#1B2030] text-[#8892A6] hover:text-[#E8ECF4] transition-colors border border-transparent hover:border-[#2A3050]">
             <Search className="h-4 w-4" />
           </button>
        </div>
      </div>

      {/* Main Graph Area */}
      <div className="flex-1 relative overflow-hidden bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.03)_0%,transparent_70%)]">
        {loading && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#070a10]/80 backdrop-blur-md">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400/20 blur-2xl rounded-full animate-pulse" />
              <Loader2 className="h-10 w-10 animate-spin text-cyan-400 relative z-10" />
            </div>
            <p className="text-sm font-black text-[#8892A6] uppercase tracking-[0.3em] mt-6 animate-pulse">Compiling Market Map...</p>
          </div>
        )}

        <AnimatePresence>
          {data && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            >
              <svg 
                width="100%" 
                height="100%" 
                viewBox="0 0 1000 800"
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
                className="transition-transform duration-300 ease-out"
              >
                <defs>
                  <filter id="node-glow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <linearGradient id="edge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(34,211,238,0.1)" />
                    <stop offset="100%" stopColor="rgba(34,211,238,0.4)" />
                  </linearGradient>
                </defs>

                {/* Edges */}
                {data.edges.map((edge, i) => {
                  const source = data.nodes.find(n => n.id === edge.source);
                  const target = data.nodes.find(n => n.id === edge.target);
                  if (!source || !target) return null;

                  return (
                    <motion.line
                      key={edge.id}
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke="url(#edge-grad)"
                      strokeWidth={edge.strength || 1}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1, delay: i * 0.01 }}
                    />
                  );
                })}

                {/* Nodes */}
                {data.nodes.map((node, i) => {
                  const isInsider = node.type === 'insider';
                  const isCluster = node.isCluster;
                  const isSelected = selectedNode?.id === node.id;

                  return (
                    <motion.g
                      key={node.id}
                      transform={`translate(${node.x},${node.y})`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => setSelectedNode(node)}
                      className="cursor-pointer"
                    >
                      {isCluster && (
                        <circle r="45" fill="rgba(34,211,238,0.05)" className="animate-pulse" />
                      )}
                      
                      <circle
                        r={isInsider ? 24 : 18}
                        fill={isInsider ? "#0F1218" : "#1B2030"}
                        stroke={isInsider ? isCluster ? "#22d3ee" : "rgba(34,211,238,0.5)" : "#2A3050"}
                        strokeWidth={isSelected ? 4 : 2}
                        filter={isCluster ? "url(#node-glow)" : ""}
                        className="transition-all duration-200"
                      />
                      
                      <g transform={`translate(0, ${isInsider ? 42 : 36})`}>
                        <text
                          textAnchor="middle"
                          fill={isInsider ? "#E8ECF4" : "#8892A6"}
                          fontSize={isInsider ? 11 : 9}
                          fontWeight={isInsider ? "900" : "bold"}
                          className="uppercase tracking-tighter"
                        >
                          {node.name}
                        </text>
                        {node.ticker && (
                          <text
                            y="12"
                            textAnchor="middle"
                            fill="#8892A6"
                            fontSize="8"
                            fontFamily="monospace"
                          >
                            ${node.ticker}
                          </text>
                        )}
                      </g>

                      {isInsider ? (
                        <User className="h-4 w-4 text-cyan-400/80" x="-8" y="-8" />
                      ) : (
                        <Building2 className="h-4 w-4 text-[#8892A6]" x="-8" y="-8" />
                      )}
                    </motion.g>
                  );
                })}
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        <div className="absolute bottom-8 right-8 flex flex-col gap-2 z-30">
          <button onClick={() => setZoom(z => Math.min(z + 0.2, 2))} className="p-3 rounded-xl bg-[#0F1218]/80 backdrop-blur-xl border border-[#1B2030] text-[#8892A6] hover:text-cyan-400 transition-all">
            <ZoomIn className="h-5 w-5" />
          </button>
          <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))} className="p-3 rounded-xl bg-[#0F1218]/80 backdrop-blur-xl border border-[#1B2030] text-[#8892A6] hover:text-cyan-400 transition-all">
            <ZoomOut className="h-5 w-5" />
          </button>
          <button onClick={() => setZoom(1)} className="p-3 rounded-xl bg-[#0F1218]/80 backdrop-blur-xl border border-[#1B2030] text-[#8892A6] hover:text-cyan-400 transition-all">
            <Maximize className="h-5 w-5" />
          </button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-8 left-8 p-5 rounded-2xl bg-[#0F1218]/80 backdrop-blur-xl border border-[#1B2030] z-30 space-y-4">
           <p className="text-[10px] font-black text-[#8892A6] uppercase tracking-[0.2em] border-b border-[#1B2030] pb-2">Forensic Legend</p>
           <div className="flex items-center gap-4">
             <div className="h-4 w-4 rounded-full bg-[#0F1218] border-2 border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.3)]" />
             <span className="text-[10px] font-black text-[#E8ECF4] uppercase tracking-tighter">Multi-Issuer Cluster</span>
           </div>
           <div className="flex items-center gap-4">
             <div className="h-4 w-4 rounded-full bg-[#1B2030] border-2 border-[#2A3050]" />
             <span className="text-[10px] font-black text-[#8892A6] uppercase tracking-tighter">Standard Issuer</span>
           </div>
           <div className="flex items-center gap-4">
             <div className="h-[2px] w-5 bg-gradient-to-r from-cyan-400/10 to-cyan-400/60" />
             <span className="text-[10px] font-black text-[#8892A6] uppercase tracking-tighter">Shared Director Link</span>
           </div>
        </div>

        {/* Info Panel */}
        {selectedNode && (
          <motion.div 
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute top-8 right-8 w-80 p-6 rounded-2xl bg-[#0F1218]/90 backdrop-blur-2xl border border-[#1B2030] z-30 shadow-2xl"
          >
             <div className="flex items-center justify-between mb-6">
               <h3 className="text-sm font-black text-cyan-400 uppercase tracking-tighter flex items-center gap-2">
                 <Info className="h-4 w-4" />
                 Node Intelligence
               </h3>
               <button onClick={() => setSelectedNode(null)} className="text-[#8892A6] hover:text-[#E8ECF4] font-black">×</button>
             </div>
             
             <div className="space-y-6">
               <div>
                 <p className="text-[10px] text-[#8892A6] uppercase font-black tracking-widest mb-1">Entity Name</p>
                 <p className="text-lg font-black text-[#E8ECF4] leading-tight uppercase tracking-tighter">{selectedNode.name}</p>
                 {selectedNode.ticker && <p className="text-cyan-400 font-mono text-sm mt-1">${selectedNode.ticker}</p>}
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div className="p-3 rounded-xl bg-[#1B2030]/50 border border-[#2A3050]">
                   <p className="text-[9px] text-[#8892A6] uppercase font-black mb-1">Connections</p>
                   <p className="text-xl font-black text-[#E8ECF4]">{selectedNode.connections}</p>
                 </div>
                 <div className="p-3 rounded-xl bg-[#1B2030]/50 border border-[#2A3050]">
                   <p className="text-[9px] text-[#8892A6] uppercase font-black mb-1">Risk Rating</p>
                   <p className={`text-xl font-black ${selectedNode.isCluster ? 'text-rose-400' : 'text-emerald-400'}`}>
                     {selectedNode.isCluster ? 'HIGH' : 'LOW'}
                   </p>
                 </div>
               </div>

               {selectedNode.isCluster && (
                 <div className="p-4 rounded-xl bg-cyan-400/5 border border-cyan-400/20">
                   <p className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mb-2">Forensic Alert</p>
                   <p className="text-xs text-[#8892A6] leading-relaxed italic">
                     This entity operates across <span className="text-[#E8ECF4] font-bold">{selectedNode.issuerCount} different issuers</span>. Potential multi-company dilutor or shadow director profile detected.
                   </p>
                 </div>
               )}
               
               <button className="w-full py-3 bg-[#1B2030] text-[#E8ECF4] rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#2A3050] transition-all border border-[#2A3050]">
                 View Full Intelligence
               </button>
             </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
