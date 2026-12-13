"use strict";
const $ = (id) => document.getElementById(id),
  form = document.querySelector("form"),
  inputs = [...form.querySelectorAll("input,textarea,select")];
const json = (obj) => JSON.stringify(obj, null, 2);
function validModel(model) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,149}$/.test(model))
    throw Error("请核对模型 ID。");
}
let sequence = 0;

async function compute([a, b, c, d, e, f, g, h, i]) {
  validModel(c);
  const stream = b === "SSE 流式";
  const body = json({
    model: c,
    messages: [{ role: "user", content: d }],
    stream,
  });
  const endpoint = "https://api.modbapi.com/v1/chat/completions";
  const sample = stream
    ? 'data: {"choices":[{"delta":{"content":"缓"}}]}\n\ndata: {"choices":[{"delta":{"content":"存"}}]}\n\ndata: [DONE]'
    : '{"choices":[{"message":{"content":"缓存"}}]}';
  let code;
  if (a === "cURL")
    code = `curl -fsS ${stream ? "-N " : ""}${endpoint} -H "Authorization: Bearer $MODB_API_KEY" -H 'Content-Type: application/json' --data-binary @- <<'BODY'\n${body}\nBODY`;
  if (a === "Python")
    code = `import os, urllib.request\nreq = urllib.request.Request('${endpoint}', data=${JSON.stringify(body)}.encode(), headers={'Authorization':'Bearer '+os.environ['MODB_API_KEY'],'Content-Type':'application/json'})\nwith urllib.request.urlopen(req, timeout=60) as res:\n    for line in res:\n        print(line.decode(),end='')`;
  if (a === "Node.js")
    code = `// node example.mjs\nconst key = process.env.MODB_API_KEY;\nif (!key) throw Error('Set MODB_API_KEY');\nconst res = await fetch('${endpoint}', {method:'POST', headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:${JSON.stringify(body)}});\nif (!res.ok) throw Error(String(res.status));\nfor await (const chunk of res.body) process.stdout.write(chunk);`;
  return [a + " · " + b, code, "示意响应（截取）\n" + sample];
}
async function render() {
  const run = ++sequence;
  $("status").textContent = "";
  try {
    if (
      !form.checkValidity() ||
      inputs.some((x) => x.required && x.type === "textarea" && !x.value.trim())
    )
      throw Error("请填写必填项，并检查数字范围。");
    const [title, result, note = ""] = await compute(
      inputs.map((x) => (x.type === "number" ? x.valueAsNumber : x.value)),
    );
    if (run !== sequence) return;
    $("headline").textContent = title;
    $("output").textContent = result;
    $("tip").textContent = note;
    $("copy").disabled = false;
  } catch (error) {
    if (run !== sequence) return;
    $("headline").textContent = "请检查输入";
    $("output").textContent = error.message;
    $("tip").textContent = "";
    $("copy").disabled = true;
  }
}
form.addEventListener("input", render);
form.addEventListener("reset", () => queueMicrotask(render));
form.addEventListener("submit", (event) => event.preventDefault());
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();
