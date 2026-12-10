#!/usr/bin/env python3
"""Merge new page comments from the ntfy channel (kept there only 12 h) into comments.json.

Runs every 15 min in GitHub Actions (.github/workflows/comments.yml), which commits the file,
and independently on Franta's Mac (launchd cz.frantisekdron.ros-komentare), so comments are kept
even when one of the two is down. No git here: it only updates comments.json next to this file.
"""
import json, os, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
TOPIC = os.environ.get('ROS_TOPIC', 'ros-albedo-f7089552aa20')
P = os.path.join(HERE, 'comments.json')


def key(c):
    return (c.get('s'), c.get('t'), c.get('n', ''))


def main():
    cur = json.load(open(P, encoding='utf-8')) if os.path.exists(P) else []
    have = {key(c) for c in cur}
    raw = urllib.request.urlopen(f'https://ntfy.sh/{TOPIC}/json?poll=1&since=all', timeout=30).read().decode('utf-8', 'replace')
    new = []
    for line in raw.splitlines():
        try:
            m = json.loads(line)
            if m.get('event') != 'message':
                continue
            c = json.loads(m['message'])
            c.setdefault('d', m['time'] * 1000)
            c = {k: c[k] for k in ('s', 'n', 't', 'd') if k in c}
            if c.get('s') and c.get('t') and key(c) not in have:
                have.add(key(c))
                new.append(c)
        except Exception:
            pass
    if new:
        cur = sorted(cur + new, key=lambda c: c.get('d', 0))
        with open(P, 'w', encoding='utf-8') as f:
            json.dump(cur, f, ensure_ascii=False, indent=1)
            f.write('\n')
    print(f'new comments: {len(new)}, total {len(cur)}')


if __name__ == '__main__':
    main()
