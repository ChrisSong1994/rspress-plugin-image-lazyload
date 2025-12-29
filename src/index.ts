import { addLazyLoading } from "./formatImgTag";
import * as path from "node:path";

export function lazyLoadPlugin() {
  return {
    name: "rspress-plugin-image-lazyload",
    async afterBuild(config: any, isProd: any) {
      // 获取config.root 的父级目录
      const parentDir = path.dirname(config.root);
      const outDir = path.join(parentDir, config.outDir || "doc_build");
      console.log("outDir", outDir);
      if (isProd) {
        await addLazyLoading(outDir);
      }
    },
  };
}
