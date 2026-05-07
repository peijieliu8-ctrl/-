import { Bot, Download, ExternalLink, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { contact } from "../data/profile";

function Contact() {
  return (
    <section id="contact" className="section-shell scroll-mt-24 py-20">
      <motion.div
        className="bento-card overflow-hidden"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
      >
        <div className="grid gap-0 lg:grid-cols-[1fr_0.85fr]">
          <div className="p-6 sm:p-8 lg:p-10">
            <p className="section-kicker">联系我</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">联系我</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              如果你正在寻找一名能够把 AI 能力拆成业务系统、指标闭环和可控方案的 AI 产品经理，欢迎与我联系。
            </p>
          </div>

          <div className="border-t border-white/10 bg-black/[0.15] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <div className="grid gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-4 text-slate-100 transition hover:border-cyan-300/30 hover:bg-white/[0.07]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Mail size={18} className="text-cyan-200" />
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500">邮箱</span>
                    <span className="break-all text-sm font-medium">{contact.email}</span>
                  </span>
                </span>
                <ExternalLink size={16} className="text-slate-500" />
              </a>

              <a
                href={contact.aiAvatarUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-4 text-slate-100 transition hover:border-violet-300/30 hover:bg-white/[0.07]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Bot size={18} className="text-violet-200" />
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500">AI 分身</span>
                    <span className="break-all text-sm font-medium">{contact.aiAvatarUrl}</span>
                  </span>
                </span>
                <ExternalLink size={16} className="text-slate-500" />
              </a>

              <a
                href={contact.resumeUrl}
                download
                className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-4 text-slate-100 transition hover:border-cyan-300/30 hover:bg-white/[0.07]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Download size={18} className="text-cyan-200" />
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500">简历下载</span>
                    <span className="text-sm font-medium">刘沛杰简历.docx</span>
                  </span>
                </span>
                <ExternalLink size={16} className="text-slate-500" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
