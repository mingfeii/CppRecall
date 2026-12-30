"""Compile and run standalone C++ examples from the offline library."""
from pathlib import Path
import os
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
STDS = {"C++98": "c++98", "C++11": "c++11", "C++14": "c++14",
        "C++17": "c++17", "C++20": "c++20", "C++23": "c++23"}


def main():
    compiler = os.environ.get("CXX") or shutil.which("g++") or shutil.which("clang++")
    if not compiler:
        raise SystemExit("g++ or clang++ required; set CXX to the compiler path.")
    passed = 0
    failed = []
    with tempfile.TemporaryDirectory(prefix="cpprecall-") as temp:
        temp_path = Path(temp)
        for md in sorted((ROOT / "knowledge").rglob("*.md")):
            text = md.read_text(encoding="utf-8")
            standard = re.search(r"^standard: (C\+\+\d+)$", text, re.M).group(1)
            expected = re.findall(r"^```text\s*\n(.*?)^```\s*$", text, re.M | re.S)
            normalize = lambda output: "\n".join(line.rstrip() for line in output.strip().splitlines())
            for n, example in enumerate(re.findall(r"^```cpp\s*\n(.*?)^```\s*$", text, re.M | re.S), 1):
                if not re.search(r"\bint\s+main\s*\(", example):
                    continue
                name = f"{md.stem}-{n}"
                src = temp_path / f"{name}.cpp"
                exe = temp_path / f"{name}.exe"
                src.write_text(example, encoding="utf-8")
                try:
                    subprocess.run([compiler, "-std=" + STDS[standard], "-Wall", "-Wextra", "-pedantic-errors",
                                    str(src), "-o", str(exe)], cwd=temp, check=True, timeout=60, capture_output=True)
                    result = subprocess.run([str(exe)], cwd=temp, check=True, timeout=5, capture_output=True, text=True)
                    if n <= len(expected) and normalize(result.stdout) != normalize(expected[n - 1]):
                        print(f"FAIL {name}: expected {expected[n - 1]!r}, got {result.stdout!r}")
                        failed.append(name)
                        continue
                    print(f"PASS {name} ({standard}): {result.stdout.strip()}")
                    passed += 1
                except (subprocess.SubprocessError, OSError) as error:
                    details = getattr(error, "stderr", "")
                    print(f"FAIL {name}: {error}\n{details}")
                    failed.append(name)
    print(f"{passed} passed, {len(failed)} failed")
    if failed or passed == 0:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
