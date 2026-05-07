import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { journey } from "../data/profile";

function Journey() {
  return (
    <section id="journey" className="section-shell scroll-mt-24 py-20">
      <div className="max-w-3xl">
        <p className="section-kicker">成长路径</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">成长路径</h2>
        <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
          我的路径不是从追技术名词开始，而是从复杂业务拆解、产品标准化，再走向 AI 产品系统设计。
        </p>
      </div>

      <div className="relative mt-12">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300/50 via-white/[0.15] to-transparent sm:block" />
        <div className="grid gap-5">
          {journey.map((item, index) => (
            <motion.article
              key={`${item.period}-${item.title}`}
              className="relative sm:pl-12"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.42, delay: index * 0.06 }}
            >
              <div className="absolute left-0 top-6 hidden h-8 w-8 items-center justify-center rounded-full border border-cyan-300/30 bg-ink-850 text-cyan-200 sm:flex">
                <MapPin size={15} />
              </div>
              <div className="bento-card bento-card-hover p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-cyan-200">{item.period}</p>
                  <p className="text-sm text-slate-500">{item.organization}</p>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
