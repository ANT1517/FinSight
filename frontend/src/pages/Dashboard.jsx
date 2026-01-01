import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";

export default function Dashboard() {
  return (
    <PageWrapper>
      <div className="relative z-10 mx-auto max-w-7xl px-8 pt-24 pb-20">

        {/* PAGE TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold tracking-tight mb-10"
        >
          Dashboard
        </motion.h1>

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Balance", value: "₹1,24,000" },
            { label: "Monthly Spend", value: "₹32,500" },
            { label: "Savings Rate", value: "22%" },
            { label: "Risk Score", value: "Moderate" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6"
            >
              <p className="text-sm text-white/60">{item.label}</p>
              <h3 className="mt-2 text-2xl font-semibold">
                {item.value}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">

          {/* SPENDING CHART */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6"
          >
            <h4 className="text-lg font-semibold mb-4">
              Monthly Spending
            </h4>
            <div className="h-64 rounded-xl bg-gradient-to-br from-cyan-400/20 via-teal-400/10 to-emerald-400/20 flex items-center justify-center text-white/60">
              Chart Placeholder
            </div>
          </motion.div>

          {/* NET WORTH */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6"
          >
            <h4 className="text-lg font-semibold mb-4">
              Net Worth Growth
            </h4>
            <div className="h-64 rounded-xl bg-gradient-to-br from-indigo-400/20 via-purple-400/10 to-pink-400/20 flex items-center justify-center text-white/60">
              Chart Placeholder
            </div>
          </motion.div>

        </div>

        {/* LOWER GRID */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">

          {/* TRANSACTIONS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6"
          >
            <h4 className="text-lg font-semibold mb-4">
              Recent Transactions
            </h4>

            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex justify-between">
                <span>Amazon</span>
                <span>- ₹2,400</span>
              </li>
              <li className="flex justify-between">
                <span>Rent</span>
                <span>- ₹15,000</span>
              </li>
              <li className="flex justify-between">
                <span>Salary</span>
                <span className="text-emerald-300">+ ₹50,000</span>
              </li>
            </ul>
          </motion.div>

          {/* AI INSIGHTS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6"
          >
            <h4 className="text-lg font-semibold mb-4">
              AI Insights
            </h4>

            <p className="text-white/70 text-sm leading-relaxed">
              You are spending 18% more on food this month.
              Reducing discretionary expenses by ₹4,000 can
              increase your savings rate to 28%.
            </p>
          </motion.div>

        </div>

      </div>
    </PageWrapper>
  );
}
