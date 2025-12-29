import * as fs from "fs/promises";
import * as path from "path";
import * as cheerio from "cheerio";

/**
 * 递归处理目录下的所有 HTML 文件，为 img 标签添加 loading="lazy"
 * @param dirPath 目标目录路径
 */
export async function addLazyLoading(dirPath: string): Promise<void> {
  try {
    const files = await fs.readdir(dirPath);

    // 使用 Promise.all 并行处理当前目录下的内容
    await Promise.all(
      files.map(async (file: string) => {
        const fullPath = path.join(dirPath, file);
        const stats = await fs.stat(fullPath);

        if (stats.isDirectory()) {
          await addLazyLoading(fullPath);
        } else if (path.extname(fullPath).toLowerCase() === ".html") {
          await processHtmlFile(fullPath);
        }
      })
    );
  } catch (error) {
    console.error(`读取目录 ${dirPath} 出错:`, error);
  }
}

/**
 * 处理单个 HTML 文件
 * @param filePath 文件路径
 */
async function processHtmlFile(filePath: string): Promise<void> {
  try {
    const content = await fs.readFile(filePath, "utf-8");
    const $ = cheerio.load(content);
    const imgTags = $("img");

    if (imgTags.length === 0) return;

    let hasChange = false;
    imgTags.each((_, el) => {
      const $img = $(el);
      if (!$img.attr("loading")) {
        $img.attr("loading", "lazy");
        hasChange = true;
      }
    });

    if (hasChange) {
      await fs.writeFile(filePath, $.html(), "utf-8");
      console.log(`Successfully updated: ${filePath}`);
    }
  } catch (error) {
    console.error(`处理文件 ${filePath} 出错:`, error);
  }
}
