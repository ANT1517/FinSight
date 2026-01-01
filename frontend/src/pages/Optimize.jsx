import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";

export default function Optimize() {
  return (
    <PageWrapper>
      <div className="relative z-10 mx-auto max-w-7xl px-8 pt-24 pb-20">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold tracking-tight mb-12"
        >
          Portfolio Optimization
        </motion.h1>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* LEFT — INPUTS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8"
          >
            <h3 className="text-lg font-semibold mb-6">
              Optimization Inputs
            </h3>

            {/* Risk */}
            <div className="mb-6">
              <label className="text-sm text-white/70 block mb-2">
                Risk Tolerance
              </label>
              <select className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-white focus:outline-none">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            {/* Target Return */}
            <div className="mb-6">
              <label className="text-sm text-white/70 block mb-2">
                Target Annual Return (%)
              </label>
              <input
                type="number"
                placeholder="12"
                className="w-full rounded-xl bg-black/30 border border-white/10 px-0.5 py-3 text-white focus:outline-none"
              />
            </div>

            {/* Investment */}
            <div className="mb-8">
              <label className="text-sm text-white/70 block mb-2">
                Total Investment (₹)
              </label>
              <input
                type="number"
                placeholder="500000"
                className="w-full rounded-xl bg-black/30 border border-white/10 px-0.5 py-3 text-white focus:outline-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-8 py-3 text-sm font-semibold text-black shadow-lg shadow-emerald-400/20"
            >
              Run Optimization
            </motion.button>
          </motion.div>

          {/* RIGHT — RESULTS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8"
          >
            <h3 className="text-lg font-semibold mb-6">
              Optimized Portfolio
            </h3>

            {/* Chart Placeholder */}
            <div className="h-64 rounded-xl bg-gradient-to-br from-cyan-400/20 via-teal-400/10 to-emerald-400/20 flex items-center justify-center text-white/60 mb-6">
              Allocation Chart
            </div>

            {/* Allocation */}
            <ul className="space-y-3 text-sm text-white/80 mb-6">
              <li className="flex justify-between">
                <span>Equities</span>
                <span>55%</span>
              </li>
              <li className="flex justify-between">
                <span>Debt</span>
                <span>30%</span>
              </li>
              <li className="flex justify-between">
                <span>Gold</span>
                <span>15%</span>
              </li>
            </ul>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-xl bg-black/30 p-4 text-center">
                <p className="text-xs text-white/60">Return</p>
                <p className="font-semibold">13.4%</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4 text-center">
                <p className="text-xs text-white/60">Risk</p>
                <p className="font-semibold">Moderate</p>
              </div>
              <div className="rounded-xl bg-black/30 p-4 text-center">
                <p className="text-xs text-white/60">Sharpe</p>
                <p className="font-semibold">1.42</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
