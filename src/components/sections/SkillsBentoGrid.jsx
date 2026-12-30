import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Code2, 
  Play, 
  Radio, 
  Terminal, 
  Cloud, 
  Database, 
  Zap 
} from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import { launchConfetti } from "../ui/ConfettiLauncher";

const codeSnippets = {
  javascript: {
    title: "JavaScript (ES6+)",
    file: "realtimeAuction.js",
    code: `// Real-Time Socket.io Bid Handler with Anti-Sniping
io.on("connection", (socket) => {
  socket.on("place_bid", async ({ auctionId, amount, bidderId }) => {
    const auction = await Auction.findById(auctionId);
    if (amount <= auction.currentBid) return socket.emit("error", "Bid too low");

    // 3-Minute Anti-Sniping Extension Algorithm
    const timeLeft = auction.endTime - Date.now();
    if (timeLeft < 180000) auction.endTime += 180000;

    auction.currentBid = amount;
    auction.bidHistory.push({ bidderId, amount, time: new Date() });
    await auction.save();

    io.to(auctionId).emit("bid_updated", { currentBid: amount, endTime: auction.endTime });
  });
});`,
    output: `✔ Socket connection verified (id: "sk_9f82a")
✔ Bid received: $1,450.00 from bidder_730
⚡ Anti-sniping triggered: Timer extended by 3m00s
✔ Broadcasted 'bid_updated' event to 42 active peers (1.4ms)`
  },
  cpp: {
    title: "C++ (OOPs & DSA)",
    file: "minHeapPriorityQueue.cpp",
    code: `// Template Min-Heap Priority Queue for Scheduling
template <typename T>
class PriorityQueue {
private:
    std::vector<T> heap;
    void heapifyUp(int i) {
        while (i > 0 && heap[(i-1)/2] > heap[i]) {
            std::swap(heap[i], heap[(i-1)/2]);
            i = (i-1)/2;
        }
    }
public:
    void push(T val) {
        heap.push_back(val);
        heapifyUp(heap.size() - 1);
    }
    T top() const { return heap.front(); }
};`,
    output: `✔ Compiled with g++ -O3 (0 warnings)
✔ Pushed 10,000 algorithmic nodes
✔ Min element extracted: 3.14159 (O(log N))
✔ Memory safely released via RAII destructor`
  },
  java: {
    title: "Java (Backend & OOP)",
    file: "AuthService.java",
    code: `// JWT Security & Role-Based Access Validation
public class AuthService {
    public Claims validateToken(String token) {
        return Jwts.parserBuilder()
            .setSigningKey(secretKey)
            .build()
            .parseClaimsJws(token)
            .getBody();
    }

    public boolean hasRole(Claims claims, Role requiredRole) {
        String userRole = claims.get("role", String.class);
        return userRole.equalsIgnoreCase(requiredRole.name());
    }
}`,
    output: `✔ Token signature HMAC-SHA256 verified
✔ Principal: user_prashant (Role: ADMIN)
✔ Route authorization passed: Access Granted [200 OK]`
  }
};

export default function SkillsBentoGrid() {
  const [activeCodeLang, setActiveCodeLang] = useState("javascript");
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [simulatedBid, setSimulatedBid] = useState(1300);
  const [socketPackets, setSocketPackets] = useState([
    { id: 1, text: "Client #1 connected (IP: 192.168.1.14)", time: "10:12:01" },
    { id: 2, text: "BID_PLACED: $1,250 on Item #402 (Bidder: user_82)", time: "10:12:04" },
    { id: 3, text: "SYNC_BROADCAST: 44 clients updated (Latency: 18ms)", time: "10:12:04" }
  ]);

  const handleRunCode = () => {
    setIsRunningCode(true);
    setTimeout(() => {
      setIsRunningCode(false);
      launchConfetti();
    }, 500);
  };

  const handleSimulateBid = () => {
    const nextBid = simulatedBid + 50;
    setSimulatedBid(nextBid);
    const now = new Date().toLocaleTimeString();
    const newPacket = {
      id: Date.now(),
      text: `LIVE_BID: $${nextBid} placed (Timer +3m)`,
      time: now
    };
    const syncPacket = {
      id: Date.now() + 1,
      text: `WS_BROADCAST: Item #402 updated to $${nextBid} (14ms)`,
      time: now
    };
    setSocketPackets((prev) => [newPacket, syncPacket, ...prev.slice(0, 2)]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
      
      {/* Bento Tile 1: Multi-Language Live Code Sandbox */}
      <div className="lg:col-span-7">
        <SpotlightCard
          spotlightColor="rgba(255, 59, 105, 0.18)"
          borderColor="rgba(255, 59, 105, 0.35)"
          className="p-6 h-full flex flex-col justify-between"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.08] mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Interactive Code Sandbox</h3>
                  <span className="text-[11px] text-slate-400 font-mono">
                    ES6+ • C++ DSA • Java OOP
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/[0.08]">
                {Object.keys(codeSnippets).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveCodeLang(key)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      activeCodeLang === key
                        ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white font-bold shadow-sm"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {key === "javascript" ? "JS (ES6)" : key === "cpp" ? "C++ (DSA)" : "Java"}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between bg-[#070a12] px-3.5 py-2 rounded-t-xl border border-white/[0.08] text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                <span className="text-cyan-300 font-semibold">
                  {codeSnippets[activeCodeLang].file}
                </span>
              </span>
              <button
                type="button"
                onClick={handleRunCode}
                disabled={isRunningCode}
                className="px-3 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 hover:text-white font-mono text-[11px] flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
              >
                <Play className={`w-3 h-3 ${isRunningCode ? "animate-spin" : ""}`} />
                <span>{isRunningCode ? "Executing..." : "Run Snippet"}</span>
              </button>
            </div>

            <div className="bg-[#05070d] p-4 font-mono text-xs text-slate-200 overflow-x-auto border-x border-white/[0.08] max-h-44 leading-relaxed">
              <pre className="text-slate-300">
                <code>{codeSnippets[activeCodeLang].code}</code>
              </pre>
            </div>

            <div className="bg-[#080c18] p-3 rounded-b-xl border border-white/[0.08] text-xs font-mono">
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1 flex items-center gap-1">
                <Terminal className="w-3 h-3 text-emerald-400" />
                <span>EXECUTION OUTPUT</span>
              </div>
              <pre className="text-emerald-400 text-[11px] whitespace-pre-wrap">
                {codeSnippets[activeCodeLang].output}
              </pre>
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Bento Tile 2: WebSocket & Socket.io Live Visualizer */}
      <div className="lg:col-span-5">
        <SpotlightCard
          spotlightColor="rgba(0, 240, 255, 0.18)"
          borderColor="rgba(0, 240, 255, 0.35)"
          className="p-6 h-full flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  <Radio className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Socket.io Telemetry</h3>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Sub-ms Real-Time Packet Hub
                  </span>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ONLINE (WS: 101)
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#060912] border border-white/[0.08] mb-3 text-center">
              <div className="flex items-center justify-around py-2">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-xs font-mono font-bold shadow-md">
                    C1
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 font-mono">Bidder</span>
                </div>

                <div className="flex-1 px-2 flex flex-col items-center">
                  <span className="text-[9px] font-mono text-rose-400 animate-pulse">
                    WS: ${simulatedBid}
                  </span>
                  <div className="w-full h-0.5 bg-gradient-to-r from-cyan-400 via-rose-500 to-purple-500" />
                  <span className="text-[9px] font-mono text-slate-500 mt-0.5">18ms</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-500/50 flex items-center justify-center text-rose-400 text-xs font-mono font-bold shadow-md shadow-rose-500/20">
                    SRV
                  </div>
                  <span className="text-[9px] text-slate-300 mt-1 font-mono font-bold">Node.js</span>
                </div>

                <div className="flex-1 px-2 flex flex-col items-center">
                  <span className="text-[9px] font-mono text-emerald-400 animate-pulse">
                    BROADCAST
                  </span>
                  <div className="w-full h-0.5 bg-gradient-to-r from-rose-500 to-emerald-400" />
                  <span className="text-[9px] font-mono text-slate-500 mt-0.5">42 Peers</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-xs font-mono font-bold shadow-md">
                    C2
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 font-mono">Seller</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSimulateBid}
                className="w-full mt-2 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-mono text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-cyan-500/20"
              >
                <Radio className="w-3.5 h-3.5" />
                <span>Trigger New Socket Event (+$50)</span>
              </button>
            </div>

            <div className="space-y-1.5 max-h-28 overflow-y-auto font-mono text-[11px]">
              {socketPackets.map((pkt) => (
                <div
                  key={pkt.id}
                  className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05] flex items-center justify-between text-slate-300"
                >
                  <span className="truncate pr-2">{pkt.text}</span>
                  <span className="text-slate-500 text-[10px] flex-shrink-0">{pkt.time}</span>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Bento Tile 3: AWS Cloud & Databases */}
      <div className="lg:col-span-6">
        <SpotlightCard
          spotlightColor="rgba(16, 185, 129, 0.18)"
          borderColor="rgba(16, 185, 129, 0.35)"
          className="p-6 h-full flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Cloud className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">AWS Cloud & Database Pipeline</h3>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Serverless • IAM • MongoDB Indexes
                  </span>
                </div>
              </div>
              <span className="text-xs font-mono text-emerald-400">AWS Certified Day</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
                <div className="text-amber-400 text-xs font-mono font-bold mb-1">EC2</div>
                <p className="text-[10px] text-slate-400 leading-tight">Instance VPC</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
                <div className="text-cyan-400 text-xs font-mono font-bold mb-1">S3 Bucket</div>
                <p className="text-[10px] text-slate-400 leading-tight">Asset Storage</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
                <div className="text-rose-400 text-xs font-mono font-bold mb-1">Lambda</div>
                <p className="text-[10px] text-slate-400 leading-tight">Serverless</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
                <div className="text-purple-400 text-xs font-mono font-bold mb-1">IAM Roles</div>
                <p className="text-[10px] text-slate-400 leading-tight">Least Privilege</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#060a14] border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-bold font-mono flex items-center gap-1">
                  <Database className="w-3.5 h-3.5" /> MongoDB
                </span>
                <span className="text-[11px] font-mono text-slate-400">4 Normalized Indexed Collections</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-white/[0.06]">
                <span className="text-cyan-400 font-bold font-mono flex items-center gap-1">
                  <Database className="w-3.5 h-3.5" /> MySQL
                </span>
                <span className="text-[11px] font-mono text-slate-400">Relational Modeling for AI Job Roadmaps</span>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Bento Tile 4: Frontend Performance & SEO */}
      <div className="lg:col-span-6">
        <SpotlightCard
          spotlightColor="rgba(139, 92, 246, 0.18)"
          borderColor="rgba(139, 92, 246, 0.35)"
          className="p-6 h-full flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Frontend Performance & SEO</h3>
                  <span className="text-[11px] text-slate-400 font-mono">
                    React 19 • Vite • Tailwind CSS
                  </span>
                </div>
              </div>
              <span className="text-xs font-mono text-rose-400 font-bold">99/100 Score</span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center mb-4">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="text-2xl font-extrabold font-mono text-emerald-400">99</span>
                <p className="text-[10px] text-slate-400 mt-0.5">Performance</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="text-2xl font-extrabold font-mono text-cyan-400">95+</span>
                <p className="text-[10px] text-slate-400 mt-0.5">SEO & A11y</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="text-2xl font-extrabold font-mono text-purple-400">&lt;0.8s</span>
                <p className="text-[10px] text-slate-400 mt-0.5">LCP Load Time</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Engineered using component decomposition, responsive media queries, asset optimization, lazy loading, and semantic HTML structure across 15+ production pages for BirdNet India.
            </p>
          </div>
        </SpotlightCard>
      </div>

    </div>
  );
}