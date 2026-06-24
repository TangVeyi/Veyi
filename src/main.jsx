import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import DarkVeil from './DarkVeil';
import './styles.css';

const profile = {
  name: '唐韦熠',
  role: '前端开发工程师 / AI Frontend Engineer',
  headline: '把复杂业务前端和 AI 交互做稳、做顺、做到能交付',
  summary:
    '东北大学软件工程本科，现任四川长虹网络科技有限责任公司物联网事业部云端组前端开发工程师。主要关注 Vue 业务开发、复杂管理平台、AI 助手、SSE 流式交互、文件预览下载和前后端协作链路。',
  phone: '15353711232',
  email: '1261584734@qq.com',
  base: 'China',
};

const stats = [
  ['3+', 'Years Experience'],
  ['Vue', 'Main Framework'],
  ['AI', 'SSE Assistant'],
  ['IoT', 'Platform Delivery'],
];

const experience = [
  {
    company: '四川长虹网络科技有限责任公司',
    team: '物联网事业部云端组',
    role: '前端开发工程师',
    time: '2023.07 - 至今',
    points: [
      '自校招加入后逐步成长为团队核心开发人员，承担云端物联网平台、产品线管理后台、企业宣传平台和 AI 助手等前端开发任务。',
      '在产品 AI 助手等创新业务中负责关键前端模块，将流式传输、复杂状态管理等方案平稳落地到实际业务。',
      '具备稳定的前后端联调经验和全栈协作视角，日常开发中注重代码规范、组件复用和历史组件优化。',
    ],
  },
];

const projects = [
  {
    eyebrow: '01 / IOT PLATFORM',
    title: '物联网管理平台',
    time: '2023.08 - 2025.06',
    role: '核心前端开发',
    intro:
      '核心物联网设备云端管控系统，深度对接 TR069 等底层传输协议，需要处理海量基础数据、复杂设备指令交互、远程桌面和终端日志实时通信。',
    details: [
      '针对庞大的设备 Profile 与基础数据树，引入 vxe-table 落地虚拟列表与懒加载方案，缓解 DOM 节点过多导致的页面阻塞。',
      '在前端实现基于防抖策略和高效统计算法的海量数据模糊匹配，保障高频输入下的搜索交互流畅度。',
      '围绕 TR069 设备指令高度同源但 Key/Param 繁杂的问题，提炼公共 Dialog 和业务逻辑封装，提升相似模块复用率。',
      '独立负责设备远程桌面与实时日志功能，阅读并剖析开源组件源码，打通前端、后端中间件与底层终端的实时通信链路。',
    ],
    tags: ['Vue', 'TR069', 'vxe-table', 'Virtual List', 'Realtime'],
  },
  {
    eyebrow: '02 / PRODUCT PLATFORM',
    title: '产品展示与管理平台（含前后台）',
    time: '2025.06 - 2026.04',
    role: '核心前端开发',
    intro:
      '项目包含面向用户的响应式宣传前台、面向内部的复杂产品管理后台，并集成 AI 智能对话组件。核心挑战在于多屏适配、复杂表单预览和长列表状态下的流式 AI 交互。',
    details: [
      '从零引入并主导 TailwindCSS 响应式方案，完成 Web 端与移动端同一套代码的自适应还原。',
      '负责后台多语言产品矩阵与说明书管理模块，建立跨组件数据透传机制，确保管理端填写后的产品预览效果与前台一致。',
      '在多语言说明书预览中直接调用浏览器原生 PDF 插件，实现轻量且高兼容的在线查阅体验。',
      '主导前台 AI 智能对话组件，基于 Server-Sent Events (SSE) 实现打字机效果，并处理 AbortController 请求中断和历史会话触底加载。',
      '重构 AI 弹窗交互，收敛背景参数展示，聚焦步骤展示与开始按钮等关键功能节点，降低用户认知负荷。',
    ],
    tags: ['TailwindCSS', 'SSE', 'AbortController', 'PDF Preview', 'Responsive'],
  },
];

const skills = [
  ['HTML5 / CSS3 / JavaScript', '掌握前端基础，理解 Event Loop、原型链、Promise 异步流和闭包等核心机制。'],
  ['Vue2 / Vue3', '熟练使用 Vue Router、Pinia、Vuex，能够拆分、封装和复用复杂业务组件。'],
  ['Vite / Webpack / Git', '熟悉基础构建配置、打包流程和日常协作工具，有 Jenkins 构建部署配合经验。'],
  ['Node / API Integration', '理解 HTTP 协议和前后端接口联调，具备一定 Java 后端基础和简单 CRUD 接口理解能力。'],
  ['AI Application / SSE', '关注 AI 会话状态、流式输出、请求中断、历史记录加载和用户反馈机制。'],
  ['Blob URL / OSS / PDF Preview', '能处理文件访问、在线预览、下载触发和资源链路闭环。'],
];

function App() {
  return (
    <main>
      <Hero />
      <Profile />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}

function DotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const pointer = { x: -1000, y: -1000 };
    let points = [];
    let frame = 0;
    let rafId;

    function buildPoints(width, height, gap) {
      const nextPoints = [];
      const columns = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          nextPoints.push({
            x: x * gap,
            y: y * gap,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      return nextPoints;
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = buildPoints(rect.width, rect.height, window.innerWidth < 720 ? 18 : 24);
    }

    function draw() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);

      frame += 0.016;
      const radius = window.innerWidth < 720 ? 150 : 230;

      points.forEach((point) => {
        const driftX = Math.sin(frame * 0.42 + point.phase) * 5;
        const driftY = Math.cos(frame * 0.36 + point.phase * 0.7) * 4;
        const x = point.x + driftX;
        const y = point.y + driftY;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const glow = Math.max(0, 1 - distance / radius);
        const pulse = (Math.sin(frame * 2.4 + point.phase) + 1) * 0.5;
        const alpha = 0.11 + pulse * 0.12 + glow * 0.86;
        const size = 0.95 + pulse * 0.25 + glow * 2.9;

        context.beginPath();
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fillStyle = `rgba(232, 220, 255, ${alpha})`;
        context.fill();

        if (glow > 0.2) {
          context.beginPath();
          context.arc(x, y, size * 3.6, 0, Math.PI * 2);
          context.fillStyle = `rgba(190, 164, 255, ${glow * 0.12})`;
          context.fill();
        }
      });

      rafId = window.requestAnimationFrame(draw);
    }

    function handlePointerMove(event) {
      const rect = canvas.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        pointer.x = -1000;
        pointer.y = -1000;
        return;
      }

      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    }

    function handlePointerLeave() {
      pointer.x = -1000;
      pointer.y = -1000;
    }

    resize();
    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return <canvas className="dotField" ref={canvasRef} aria-hidden="true" />;
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="darkVeilLayer" aria-hidden="true">
        <DarkVeil
          hueShift={276}
          noiseIntensity={0.018}
          scanlineIntensity={0.025}
          speed={1.35}
          scanlineFrequency={0.8}
          warpAmount={0.42}
          resolutionScale={0.86}
        />
      </div>
      <DotField />
      <div className="heroShade" />
      <nav className="nav shell" aria-label="主导航">
        <a className="brand" href="#top" aria-label="返回首页">
          <span className="brandMark">TW</span>
          <span>TANG WEIYI</span>
        </a>
        <div className="navLinks">
          <a href="#profile">简介</a>
          <a href="#experience">经历</a>
          <a href="#projects">项目</a>
          <a href="#skills">技能</a>
        </div>
        <div className="navActions">
          <a className="ghostNavButton" href="/resume.html" target="_blank" rel="noreferrer">简历</a>
          <a className="navButton" href={`mailto:${profile.email}`}>联系我 <ArrowUpRight size={16} /></a>
        </div>
      </nav>

      <div className="heroContent shell">
        <div className="heroBadge" aria-hidden="true"><Code2 size={44} /></div>
        <div className="heroLabel"><Sparkles size={16} /> {profile.role}</div>
        <h1>{profile.name}</h1>
        <p className="heroHeadline">{profile.headline}</p>
        <p className="heroSummary">{profile.summary}</p>
        <div className="heroActions">
          <a className="primaryAction" href={`mailto:${profile.email}`}><Mail size={18} />发送邮件</a>
          <a className="secondaryAction" href="/resume.html" target="_blank" rel="noreferrer"><Download size={18} />查看简历</a>
        </div>
        <div className="heroMeta">
          <span><GraduationCap size={15} />东北大学 / 软件工程</span>
          <span><BriefcaseBusiness size={15} />四川长虹网络科技 / 前端开发</span>
          <span><MapPin size={15} />{profile.base}</span>
        </div>
      </div>

      <HeroPreview />
    </section>
  );
}

function HeroPreview() {
  return (
    <div className="heroPreview shell" aria-label="项目预览窗口">
      <div className="previewSidebar">
        <div className="windowDots"><i /><i /><i /></div>
        <span>Profile</span>
        <span>Experience</span>
        <span>Selected Work</span>
      </div>
      <div className="previewMain">
        <div className="previewTopbar">
          <b>ai-frontend-profile</b>
          <em>2 projects · Vue · SSE · IoT</em>
        </div>
        <div className="previewGrid">
          <div className="previewPrompt">
            <span>Current focus</span>
            <p>把 AI 助手、复杂管理平台和文件预览链路交付到真实业务里。</p>
          </div>
          <div className="previewCode">
            <span>project highlights</span>
            <code>TR069 · vxe-table · SSE · AbortController · PDF Preview</code>
          </div>
        </div>
      </div>
    </div>
  );
}

function Profile() {
  return (
    <section className="section profileSection" id="profile">
      <div className="shell splitGrid">
        <div>
          <span className="sectionMark">01 / PROFILE</span>
          <h2>从业务平台到 AI 助手，重点是把链路做完整。</h2>
        </div>
        <div className="profileCopy">
          <p>
            我以前端开发为主线，熟悉 Vue 业务开发、组件封装、复杂表单、响应式适配和工程化协作。相比只把页面做出来，我更关注功能在真实业务中是否稳定、交互是否顺滑、后续是否易维护。
          </p>
          <div className="infoGrid">
            <div><span>学校</span><b>东北大学（985/211）</b><small>软件工程 / 本科 / 2019.09 - 2023.06</small></div>
            <div><span>当前</span><b>四川长虹网络科技有限责任公司</b><small>物联网事业部云端组 / 前端开发工程师</small></div>
          </div>
          <div className="statsGrid">
            {stats.map(([value, label]) => (
              <div key={label}><b>{value}</b><span>{label}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="shell">
        <div className="sectionHead">
          <span className="sectionMark">02 / EXPERIENCE</span>
          <h2>工作经历</h2>
        </div>
        {experience.map((item) => (
          <article className="experiencePanel" key={item.company}>
            <div className="experienceMeta">
              <span>{item.time}</span>
              <h3>{item.company}</h3>
              <p>{item.team} / {item.role}</p>
            </div>
            <ul>
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="shell">
        <div className="sectionHead projectHead">
          <span className="sectionMark">03 / SELECTED WORKS</span>
          <h2>项目重难点</h2>
        </div>
        <div className="projectStack">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <div className="projectIndex">
                <span>{project.eyebrow}</span>
                <ArrowUpRight size={28} />
              </div>
              <div className="projectBody">
                <div className="projectTitleRow">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.role} / {project.time}</p>
                  </div>
                  <Code2 size={34} />
                </div>
                <p className="projectIntro">{project.intro}</p>
                <ul className="projectDetails">
                  {project.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <div className="tagRow">
                  {project.tags.map((tag) => <em key={tag}>{tag}</em>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="shell splitGrid">
        <div>
          <span className="sectionMark">04 / CAPABILITY</span>
          <h2>技术能力</h2>
        </div>
        <div className="skillList">
          {skills.map(([title, text], index) => (
            <article className="skillItem" key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contactPage" id="contact">
      <div className="shell contactShell">
        <span className="sectionMark">05 / CONTACT</span>
        <h2>如果你需要一个能把业务前端、AI 交互和交付细节一起照顾好的工程师，我们可以继续聊聊。</h2>
        <div className="contactGrid">
          <a href={`mailto:${profile.email}`}><Mail size={18} /><span>Email</span><b>{profile.email}</b></a>
          <a href={`tel:${profile.phone}`}><Phone size={18} /><span>Phone</span><b>{profile.phone}</b></a>
          <a href="/resume.html" target="_blank" rel="noreferrer"><Download size={18} /><span>Resume</span><b>查看 HTML 简历</b></a>
        </div>
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
