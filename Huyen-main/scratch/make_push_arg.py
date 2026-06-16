import os
import json

workspace = r"c:\Users\huyenntm35\huyen-anti\testAgent"

files_to_push = [
    "index.html",
    "css/style.css",
    "js/data.js",
    "js/app.js"
]

files_array = []
for rel_path in files_to_push:
    full_path = os.path.join(workspace, rel_path.replace("/", "\\"))
    with open(full_path, "r", encoding="utf-8") as f:
        content = f.read()
    files_array.append({
        "path": rel_path,
        "content": content
    })

payload = {
    "owner": "huyenoys",
    "repo": "testAgent",
    "branch": "main",
    "message": "Initial commit",
    "files": files_array
}

output_path = os.path.join(workspace, "scratch", "push_payload.json")
os.makedirs(os.path.dirname(output_path), exist_ok=True)
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(payload, f, indent=2, ensure_ascii=False)

print("Generated payload at:", output_path)
print("Total files:", len(files_array))
print("Payload size (MB):", os.path.getsize(output_path) / (1024 * 1024))
