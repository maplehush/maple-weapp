/**
 * 展台本地静态图片统一入口（位于 example/assets/demo/，总计 < 180KB）
 * 仅用于 example/ 演示小程序，不打入 maple-weapp npm 包产物 dist/
 */
export const DEMO_SCENES = [
  "/assets/demo/scene-1.jpg",
  "/assets/demo/scene-2.jpg",
  "/assets/demo/scene-3.jpg",
  "/assets/demo/scene-4.jpg",
  "/assets/demo/scene-5.jpg",
  "/assets/demo/scene-6.jpg",
] as const;

export const DEMO_AVATARS = [
  "/assets/demo/avatar-1.jpg",
  "/assets/demo/avatar-2.jpg",
] as const;

export const DEMO_ASSETS = {
  /** 单图展示 */
  cover: DEMO_SCENES[0],
  /** 轮播图 3 帧 */
  swiper: [DEMO_SCENES[0], DEMO_SCENES[1], DEMO_SCENES[2]],
  /** 相册 4 图田字格 */
  albumFour: [DEMO_SCENES[0], DEMO_SCENES[1], DEMO_SCENES[2], DEMO_SCENES[3]],
  /** 相册 9 宫格 / 12 图折叠（循环复用本地 6 图，零额外包体积） */
  albumMany: [
    ...DEMO_SCENES,
    DEMO_SCENES[0],
    DEMO_SCENES[1],
    DEMO_SCENES[2],
    DEMO_SCENES[3],
    DEMO_SCENES[4],
    DEMO_SCENES[5],
  ],
  /** 上传组件默认已上传示例 */
  uploadFiles: [
    { url: DEMO_SCENES[0], name: "scene-1.jpg", status: "done" as const },
    { url: DEMO_SCENES[1], name: "scene-2.jpg", status: "done" as const },
  ],
  /** 头像 */
  avatar1: DEMO_AVATARS[0],
  avatar2: DEMO_AVATARS[1],
};

/** 故意不存在的本地路径，仅用于加载失败演示。 */
export const DEMO_INVALID_IMAGE = "/assets/demo/not-exist.jpg";

export const DEMO_EMPTY_IMAGE = '/assets/demo/empty-custom.png';
export const DEMO_RESULT_IMAGE = '/assets/demo/result-custom.png';
