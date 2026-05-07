import { Boxes, Layers3, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { toolGroups, trends } from "../data/profile";

function ToolsTrends() {
  return (
    <section id="tools" className="section-shell scroll-mt-24 py-20">
      <div className="max-w-3xl">
        <p className="section-kicker">工具与趋势</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">
          工具与趋势
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
          我持续使用 AI 工具提升产品工作效率，也关注企业 AI 从问答走向受控执行的趋势。
        </p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          className="bento-card p-5 sm:p-6"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
              <Boxes size={19} />
            </span>
            <h3 className="text-xl font-semibold text-white">我常用的工具</h3>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {toolGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-lg border border-white/[0.08] bg-black/[0.15] p-4 transition hover:border-cyan-300/25"
              >
                <h4 className="text-sm font-semibold text-cyan-100">{group.title}</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bento-card p-5 sm:p-6"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-300/20 bg-violet-300/10 text-violet-200">
              <TrendingUp size={19} />
            </span>
            <h3 className="text-xl font-semibold text-white">我关注的趋势</h3>
          </div>

          <div className="mt-6 grid gap-4">
            {trends.map((trend, index) => (
              <motion.article
                key={trend.title}
                className="rounded-lg border border-white/[0.08] bg-black/[0.15] p-4 transition hover:border-violet-300/25"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <div className="flex gap-3">
                  <Layers3 className="mt-1 shrink-0 text-violet-200" size={17} />
                  <div>
                    <h4 className="font-semibold text-white">{trend.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{trend.content}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ToolsTrends;
