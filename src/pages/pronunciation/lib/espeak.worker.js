/// <reference lib="webworker" />
/**
 * Runs eSpeak-NG (compiled to WASM) off the main thread.
 *
 * The package exposes eSpeak's command-line program, so each request
 * instantiates a fresh module with CLI arguments and reads the result back
 * from stdout or the in-memory file system. The compiled WebAssembly.Module
 * is cached, so only the first request pays for download + compilation.
 */
import ESpeakNg from 'espeak-ng';
import wasmUrl from 'espeak-ng/dist/espeak-ng.wasm?url';

let modulePromise = null;
const getModule = () =>
  (modulePromise ??= (async () => {
    const res = await fetch(wasmUrl);
    if (!res.ok) throw new Error(`Failed to load speech engine (${res.status})`);
    try {
      return await WebAssembly.compileStreaming(res.clone());
    } catch {
      // Some static hosts serve .wasm without the application/wasm type.
      return WebAssembly.compile(await res.arrayBuffer());
    }
  })().catch((e) => {
    modulePromise = null;
    throw e;
  }));

async function run(args) {
  const module = await getModule();
  const stdout = [];
  const instance = await ESpeakNg({
    arguments: args,
    print: (s) => stdout.push(s),
    printErr: () => {},
    instantiateWasm(imports, done) {
      WebAssembly.instantiate(module, imports).then((inst) => done(inst, module));
      return {};
    },
  });
  return { stdout, FS: instance.FS };
}

let queue = Promise.resolve();

self.onmessage = (e) => {
  const req = e.data;
  queue = queue.then(async () => {
    try {
      if (req.type === 'warmup') {
        await getModule();
        post({ id: req.id, ok: true });
      } else if (req.type === 'synth') {
        const { FS } = await run([
          '-v',
          req.voice,
          '-s',
          String(req.speed),
          '-p',
          String(req.pitch),
          '-w',
          '/out.wav',
          req.input,
        ]);
        const bytes = FS.readFile('/out.wav');
        const wav = bytes.slice().buffer;
        post({ id: req.id, ok: true, wav }, [wav]);
      } else if (req.type === 'ipa') {
        const { stdout } = await run(['-q', '-v', req.voice, '--ipa', req.text]);
        post({ id: req.id, ok: true, ipa: stdout.join(' ').replace(/\s+/g, ' ').trim() });
      }
    } catch (err) {
      post({ id: req.id, ok: false, error: err instanceof Error ? err.message : String(err) });
    }
  });
};

function post(msg, transfer = []) {
  self.postMessage(msg, transfer);
}
