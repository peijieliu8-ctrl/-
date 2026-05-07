import { BadgeCheck, Calendar, CircleDot, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "../data/profile";

function Projects() {
  return (
    <section id="projects" className="section-shell scroll-mt-24 py-20">
      <div className="max-w-3xl">
        <p className="section-kicker">项目经历</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">项目经历</h2>
        <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
          两个核心项目：一个验证 RAG 知识问答闭环，一个推动 AI 从问答升级为受控执行 Agent。
        </p>
      </div>

      <div className="mt-10 grid gap-6">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            className="bento-card bento-card-hover overflow-hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.48, delay: index * 0.08 }}
          >
            <div className="grid gap-0 lg:grid-cols-[1.45fr_0.75fr]">
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap gap-3 text-sm text-slate-400">
                  <span className="inline-flex items-center gap-2">
                    <Calendar size={16} className="text-cyan-200" />
                    {project.period}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <UserRound size={16} className="text-cyan-200" />
                    {project.role}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-300">{project.intro}</p>

                <div className="mt-6 grid gap-6 xl:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-300">
                      核心挑战
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {project.challenges.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-400">
                          <CircleDot className="mt-1 shrink-0 text-cyan-200" size={14} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-300">
                      关键工作
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {project.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-400">
                          <BadgeCheck className="mt-1 shrink-0 text-violet-200" size={15} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <aside className="border-t border-white/10 bg-black/[0.15] p-5 sm:p-7 lg:border-l lg:border-t-0">
                <h4 className="text-sm font-semibold tracking-[0.12em] text-cyan-200">
                  关键指标
                </h4>
                <div className="mt-5 divide-y divide-white/10">
                  {project.outcomes.map((metric) => (
                    <div key={`${project.name}-${metric.label}`} className="py-4 first:pt-0">
                      <p className="text-2xl font-semibold text-white">{metric.value}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
