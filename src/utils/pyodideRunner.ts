// Real Python 3 execution in WebAssembly via Pyodide CDN
export interface PythonRunResult {
  stdout: string;
  stderr: string;
  error?: string;
  durationMs: number;
}

export interface TestCaseResult {
  name: string;
  passed: boolean;
  stdout: string;
  error?: string;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<any>;
  }
}

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';

let pyodideInstance: any = null;
let loadingPromise: Promise<any> | null = null;

function injectPyodideScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      resolve();
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>('script[data-pyodide="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Failed to load Pyodide script')));
      return;
    }
    const script = document.createElement('script');
    script.src = `${PYODIDE_CDN}pyodide.js`;
    script.async = true;
    script.dataset.pyodide = 'true';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not download Pyodide from CDN. Check your internet connection.'));
    document.head.appendChild(script);
  });
}

export async function getPyodide(onStatus?: (msg: string) => void): Promise<any> {
  if (pyodideInstance) return pyodideInstance;
  if (!loadingPromise) {
    loadingPromise = (async () => {
      onStatus?.('Downloading Python 3 WebAssembly runtime...');
      await injectPyodideScript();
      onStatus?.('Initializing Pyodide interpreter...');
      const py = await window.loadPyodide!({ indexURL: PYODIDE_CDN });
      pyodideInstance = py;
      return py;
    })().catch((err) => {
      loadingPromise = null;
      throw err;
    });
  }
  return loadingPromise;
}

export function isPyodideReady(): boolean {
  return pyodideInstance !== null;
}

export async function runPythonCode(
  code: string,
  mockInputs: string[] = [],
  onStatus?: (msg: string) => void
): Promise<PythonRunResult> {
  const start = performance.now();
  try {
    const py = await getPyodide(onStatus);
    const wrapped = `
import sys, io, builtins

_buf_out = io.StringIO()
_buf_err = io.StringIO()
_old_out, _old_err = sys.stdout, sys.stderr
_old_input = builtins.input
_mock_inputs = ${JSON.stringify(mockInputs)}
_input_idx = 0

def _fake_input(prompt=""):
    global _input_idx
    if prompt:
        _buf_out.write(str(prompt))
    if _input_idx < len(_mock_inputs):
        val = _mock_inputs[_input_idx]
        _input_idx += 1
        return str(val)
    raise EOFError("No more mock inputs provided for input()")

sys.stdout = _buf_out
sys.stderr = _buf_err
builtins.input = _fake_input

_err_msg = None
_ns = {}
try:
    exec(${JSON.stringify(code)}, _ns, _ns)
except Exception as _e:
    import traceback
    _err_msg = traceback.format_exc()
finally:
    sys.stdout = _old_out
    sys.stderr = _old_err
    builtins.input = _old_input

(_buf_out.getvalue(), _buf_err.getvalue(), _err_msg)
`;
    const resultProxy = await py.runPythonAsync(wrapped);
    const [stdout, stderr, errMsg] = resultProxy.toJs();
    resultProxy.destroy?.();
    return {
      stdout: stdout || '',
      stderr: stderr || '',
      error: errMsg || undefined,
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err: any) {
    return {
      stdout: '',
      stderr: '',
      error: err?.message || String(err),
      durationMs: Math.round(performance.now() - start),
    };
  }
}

export async function runPythonTests(
  userCode: string,
  tests: { name: string; mockInputs?: string[]; testCode: string }[],
  onStatus?: (msg: string) => void
): Promise<TestCaseResult[]> {
  const results: TestCaseResult[] = [];
  for (const t of tests) {
    const combined = `${userCode}\n\n# --- AUTOMATED TEST ---\n${t.testCode}`;
    const res = await runPythonCode(combined, t.mockInputs || [], onStatus);
    results.push({
      name: t.name,
      passed: !res.error,
      stdout: res.stdout,
      error: res.error,
    });
  }
  return results;
}
