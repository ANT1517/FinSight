import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import { useState } from "react";

export default function Simulation() {
  const [years, setYears] = useState(10);

  return (
    <PageWrapper>
      <div className="relative z-10 mx-auto max-w-7xl px-8 pt-24 pb-20">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold tracking-tight mb-10"
        >
          Financial Simulation
        </motion.h1>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

          {/* LEFT INPUTS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6"
          >
            <h3 className="text-lg font-semibold mb-6">
              Simulation Inputs
            </h3>

            {/* TIME HORIZON */}
            <label className="block text-sm text-white/70 mb-2">
              Time Horizon: <span className="font-semibold text-white">{years} years</span>
            </label>

            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="w-full accent-emerald-400 mb-2"
            />

            {/* NUMBER SCALE */}
            <div className="flex justify-between text-xs text-white/50 mb-8">
              {/* <span>1</span>
              <span>5</span>
              <span>10</span>
              <span>20</span>
              <span>30</span> */}
            </div>

            {/* MONTHLY INVESTMENT */}
            <label className="block text-sm text-white/70 mb-2">
              Monthly Investment (₹)
            </label>
            <input
              type="number"
              defaultValue={5000}
              className="w-full rounded-lg bg-black/30 border border-white/10 px-0.5 py-3 text-white mb-6"
            />

            {/* RISK */}
            <label className="block text-sm text-white/70 mb-2">
              Risk Profile
            </label>
            <select className="w-full rounded-lg bg-black/30 border border-white/10 px-4 py-3 text-white mb-8">
              <option>Low</option>
              <option>Moderate</option>
              <option>High</option>
            </select>

            <button className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-3 font-semibold text-black shadow-lg hover:scale-[1.03] transition">
              Run Simulation
            </button>
          </motion.div>

          {/* RIGHT CHART */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6"
          >
            <h3 className="text-lg font-semibold mb-4">
              Monte Carlo Forecast
            </h3>

            <div className="h-72 rounded-xl bg-gradient-to-br from-cyan-400/20 via-teal-400/10 to-emerald-400/20 flex items-center justify-center text-white/60">
              Simulation Chart Placeholder
            </div>

            {/* STATS */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-xs text-white/60">Worst Case</p>
                <p className="text-lg font-semibold">₹8.2L</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-xs text-white/60">Expected</p>
                <p className="text-lg font-semibold">₹14.6L</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4">
                <p className="text-xs text-white/60">Best Case</p>
                <p className="text-lg font-semibold">₹21.3L</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </PageWrapper>
  );
}
