/** Some clients expose toDataURL without declaring it on OffscreenCanvas. */
export function exportWatermarkCanvas(
  canvas: WechatMiniprogram.OffscreenCanvas,
  success: (url: string) => void,
  failure: () => void,
): void {
  const source = canvas as WechatMiniprogram.OffscreenCanvas & {
    toDataURL?: (type: string) => string;
  };
  if (typeof source.toDataURL === "function") {
    try {
      const url = source.toDataURL("image/png");
      if (url?.startsWith("data:image/png")) {
        success(url);
        return;
      }
    } catch {
      /* Try native export below. */
    }
  }
  if (typeof wx.canvasToTempFilePath !== "function") {
    failure();
    return;
  }
  try {
    wx.canvasToTempFilePath({
      canvas,
      fileType: "png",
      success(result) {
        try {
          const fs = wx.getFileSystemManager();
          const remove = () => {
            try {
              fs.unlink({ filePath: result.tempFilePath, fail: () => {} });
            } catch {}
          };
          fs.readFile({
            filePath: result.tempFilePath,
            encoding: "base64",
            success(data) {
              remove();
              if (typeof data.data === "string" && data.data.length)
                success(`data:image/png;base64,${data.data}`);
              else failure();
            },
            fail() {
              remove();
              failure();
            },
          });
        } catch {
          failure();
        }
      },
      fail: failure,
    });
  } catch {
    failure();
  }
}
