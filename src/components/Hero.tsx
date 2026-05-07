import { ArrowDown, Bot, Camera, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useState, type ChangeEvent } from "react";
import { metrics, profile } from "../data/profile";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function Hero() {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem("lpj-avatar-preview");
    } catch {
      return null;
    }
  });
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [avatarHint, setAvatarHint] = useState("支持 JPG / PNG，本地预览");
  const avatarSrc = avatarPreview ?? profile.avatar;

  const handleAvatarUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setAvatarHint("请选择图片文件");
      event.currentTarget.value = "";
      return;
    }

    if (file.size > 2.5 * 1024 * 1024) {
      setAvatarHint("建议上传 2.5MB 以内图片");
      event.currentTarget.value = "";
      return;
    }

    const input = event.currentTarget;
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setAvatarHint("头像读取失败，请重试");
        return;
      }

      setAvatarPreview(reader.result);
      setAvatarFailed(false);
      setAvatarHint("头像已保存到当前浏览器");

      try {
        window.localStorage.setItem("lpj-avatar-preview", reader.result);
      } catch {
        setAvatarHint("头像已预览，当前浏览器未保存");
      }

      input.value = "";
    };

    reader.onerror = () => {
      setAvatarHint("头像读取失败，请重试");
      input.value = "";
    };

    reader.readAsDataURL(file);
  };

  return (
    <section id="home" className="section-shell flex min-h-screen items-center pb-16 pt-28">
      <div className="grid w-full gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="section-kicker">AI 产品经理</p>
          <h1 className="mt-5 max-w-[19rem] text-[2.15rem] font-semibold leading-[1.16] text-white sm:max-w-5xl sm:text-6xl sm:leading-tight lg:text-7xl">
            <span className="block sm:inline">专注 RAG、Agent 与</span>{" "}
            <span className="inline-block whitespace-nowrap">B 端智能客服落地</span>
          </h1>
          <p className="mt-5 text-lg leading-8 text-cyan-100/90 sm:text-xl">
            {profile.title}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            {profile.heroStatement}
          </p>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
            {profile.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {profile.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 sm:w-auto"
            >
              查看项目经历
              <ArrowDown size={17} />
            </a>
            <a
              href={profile.aiAvatarUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white transition hover:border-violet-300/40 hover:bg-white/10 sm:w-auto"
            >
              <Bot size={17} />
              和我的 AI 分身聊聊
              <ExternalLink size={15} />
            </a>
          </div>
          <p className="mt-3 text-xs leading-6 text-slate-500">
            基于我的个人经历、项目经验与 AI 产品方法论构建的对话入口。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
          className="grid gap-4"
        >
          <div className="bento-card p-5">
            <div className="flex items-center gap-5">
              <div className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-cyan-200/20 bg-cyan-300/10 shadow-glow">
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  aria-label="上传头像"
                  onChange={handleAvatarUpload}
                />
                <label
                  htmlFor="avatar-upload"
                  className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-black/0 text-cyan-50 opacity-0 transition group-hover:bg-black/45 group-hover:opacity-100"
                  title="上传头像"
                >
                  <Camera size={22} />
                </label>
                {!avatarFailed ? (
                  <img
                    src={avatarSrc}
                    alt={`${profile.name} avatar`}
                    className="h-full w-full object-cover"
                    onError={() => setAvatarFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xl font-semibold text-cyan-100">
                    {profile.initials}
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm text-slate-400">个人简介</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">{profile.name}</h2>
                <p className="mt-2 text-sm font-medium text-cyan-100">AI 产品经理</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  专注 RAG 问答、Agent 工具调用与 B 端智能客服落地
                </p>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  关注可上线、可评测、可控风险的 AI 产品系统设计
                </p>
                <label
                  htmlFor="avatar-upload"
                  className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-cyan-100 transition hover:border-cyan-300/30 hover:bg-white/[0.09]"
                >
                  <Camera size={14} />
                  上传头像
                </label>
                <p className="mt-2 text-xs leading-5 text-slate-500">{avatarHint}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                className="bento-card bento-card-hover p-5"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 + index * 0.06 }}
              >
                <p className="text-3xl font-semibold text-white">{metric.value}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
