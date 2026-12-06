/* Chinese translation of https://virtualairtrafficsystem.com/docs/. Each page's text is <id>.html in this folder. */

export type CnDocPage = {
  /** Same as the original's path segment: /docs/<id>/ there, doc-cn/<id>.html here. */
  id: string;
  title: string;
  lead: string;
};

export const cnDocPages: CnDocPage[] = [
  { id: "quickstart", title: "快速入门", lead: "以最快速度上手。" },
  { id: "flightthread", title: "航班处理流程", lead: "从推出开始。" },
  { id: "menubar", title: "主菜单栏", lead: "你与 vatSys 交互的方式。" },
  { id: "settings", title: "设置", lead: "配置 vatSys。" },
  { id: "windows", title: "窗口", lead: "附加显示。" },
  { id: "maps", title: "地图", lead: "态势地图。" },
  { id: "tools", title: "工具", lead: "操作航迹。" },
  { id: "info", title: "信息", lead: "请求航空情报（AIS）。" },
  { id: "tracks", title: "航迹", lead: "航空器航迹与标牌。" },
  { id: "strips", title: "进程单", lead: "飞行进程单。" },
  { id: "vscs", title: "VSCS", lead: "语音交换与控制系统。" },
  { id: "fdr", title: "飞行数据记录", lead: "飞行计划处理。" },
  { id: "dpk", title: "数据制作工具包（DPK）", lead: "制作 Profile 数据集。" },
  { id: "sdk", title: "软件开发工具包（SDK）", lead: "编写 vatSys 插件。" },
];

export const cnDocsOrigin = "https://virtualairtrafficsystem.com/docs/";
