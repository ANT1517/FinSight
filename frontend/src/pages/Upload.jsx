import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";

export default function Upload() {
  return (
    <PageWrapper>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-4xl px-8 pt-20"
      >
        <h1 className="text-3xl font-bold tracking-tight mb-4">
          Upload your financial data
        </h1>

        <p className="text-white/70 mb-10 max-w-xl">
          Upload your bank statements or transaction files to begin analyzing,
          forecasting, and optimizing your finances.
        </p>

        {/* Upload Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 shadow-xl">
          
          <div className="flex flex-col items-center justify-center gap-6 border-2 border-dashed border-white/20 rounded-2xl py-20 text-center hover:border-cyan-400 transition">
            <p className="text-lg font-medium">
              Drag & drop files here
            </p>
            <p className="text-sm text-white/60">
              Supported formats: CSV, XLSX
            </p>

            <button className="mt-4 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3 text-sm font-semibold text-black hover:scale-105 transition">
              Browse Files
            </button>
          </div>

        </div>
      </motion.div>
    </PageWrapper>
  );
}
