import { BarChart3, GitBranch, ScanSearch } from "lucide-react";
import { motion } from "framer-motion";
import { philosophies } from "../data/profile";

const icons = [ScanSearch, GitBranch, BarChart3];

function Philosophy() {
  return (
    <section id="philosophy" className="section-shell scroll-mt-24 py-20">
      <div className="max-w-3xl">
        <p className="section-kicker">我的主张</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">我的主张</h2>
        <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
          我对 AI 产品落地的判断，不是从模型开始，而是从业务边界、可控链路和效果闭环开始。
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {philosophies.map((item, index) => {
          const Icon = icons[index];
          return (
            <motion.article
              key={item.title}
              className="bento-card bento-card-hover p-6"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                <Icon size={20} />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{item.content}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default Philosophy;
