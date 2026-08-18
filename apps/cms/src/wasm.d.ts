// Wrangler compiles `.wasm` imports as CompiledWasm modules (WebAssembly.Module
// default export). Mirrors src/wasm.d.ts in @content-software/cms, which tsc does not
// pick up across the file: dependency boundary.
declare module "*.wasm" {
  const module: WebAssembly.Module
  export default module
}
