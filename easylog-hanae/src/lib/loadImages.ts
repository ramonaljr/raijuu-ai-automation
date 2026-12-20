interface FileProgress {
  total: number | null;
  loaded: number;
  done: boolean;
  headersReceived: boolean;
}

/**
 * Fetches and decodes a list of image URLs into ImageBitmap instances while
 * reporting monotonic download progress in [0, 1].
 */
export async function loadImages(
  urls: readonly string[],
  onProgress: (progress: number) => void,
  signal?: AbortSignal,
): Promise<ImageBitmap[]> {
  if (signal?.aborted) {
    throw signal.reason ?? new DOMException("Aborted", "AbortError");
  }

  if (urls.length === 0) {
    onProgress(1);
    return [];
  }

  const controller = new AbortController();
  const onExternalAbort = () => controller.abort(signal?.reason);
  signal?.addEventListener("abort", onExternalAbort, { once: true });

  const files: FileProgress[] = urls.map(() => ({
    total: null,
    loaded: 0,
    done: false,
    headersReceived: false,
  }));

  const bitmaps: (ImageBitmap | undefined)[] = new Array(urls.length);
  let maxProgress = 0;

  const emitProgress = () => {
    if (controller.signal.aborted) return;

    let raw: number;
    const allHeaders = files.every((file) => file.headersReceived);
    const allHaveTotal = allHeaders && files.every((file) => file.total !== null);

    if (allHaveTotal) {
      const totalBytes = files.reduce((sum, file) => sum + (file.total ?? 0), 0);
      const loadedBytes = files.reduce((sum, file) => sum + file.loaded, 0);
      raw = totalBytes > 0 ? loadedBytes / totalBytes : 0;
    } else {
      const doneCount = files.filter((file) => file.done).length;
      raw = doneCount / files.length;
    }

    if (files.every((file) => file.done)) {
      raw = 1;
    }

    maxProgress = Math.min(1, Math.max(maxProgress, raw));
    onProgress(maxProgress);
  };

  try {
    await Promise.all(
      urls.map(async (url, index) => {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(
            `Failed to fetch image "${url}": ${response.status} ${response.statusText}`,
          );
        }

        const state = files[index];
        const contentLengthHeader = response.headers.get("Content-Length");
        const parsedLength =
          contentLengthHeader !== null ? Number.parseInt(contentLengthHeader, 10) : Number.NaN;
        state.total = Number.isFinite(parsedLength) && parsedLength > 0 ? parsedLength : null;
        state.headersReceived = true;
        emitProgress();

        let blob: Blob;
        if (response.body) {
          const reader = response.body.getReader();
          const chunks: Uint8Array<ArrayBuffer>[] = [];
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
              chunks.push(value.slice());
              state.loaded += value.byteLength;
              emitProgress();
            }
          }
          state.done = true;
          emitProgress();
          const contentType = response.headers.get("Content-Type");
          blob = contentType ? new Blob(chunks, { type: contentType }) : new Blob(chunks);
        } else {
          blob = await response.blob();
          state.loaded = blob.size;
          state.done = true;
          emitProgress();
        }

        const bitmap = await createImageBitmap(blob);
        if (controller.signal.aborted) {
          bitmap.close();
          throw controller.signal.reason ?? new DOMException("Aborted", "AbortError");
        }
        bitmaps[index] = bitmap;
      }),
    );

    return bitmaps as ImageBitmap[];
  } catch (error) {
    controller.abort(error);
    for (const bitmap of bitmaps) {
      bitmap?.close();
    }
    throw error;
  } finally {
    signal?.removeEventListener("abort", onExternalAbort);
  }
}
