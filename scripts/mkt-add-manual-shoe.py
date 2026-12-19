import argparse, hashlib, json, pathlib, shutil, subprocess
p=argparse.ArgumentParser(); p.add_argument('image'); p.add_argument('name'); p.add_argument('rank',choices=['COMMON','UNCOMMON','RARE','SUPER RARE','LEGENDARY']); p.add_argument('type',choices=['WALKER','JOGGER','RUNNER','TRAINER']); a=p.parse_args()
root=pathlib.Path(subprocess.check_output(['git','rev-parse','--show-toplevel'],text=True).strip()); d=root/'public/mkt-manual-shoes'; c=d/'catalog.json'; src=pathlib.Path(a.image); b=src.read_bytes(); ext=src.suffix.lower().lstrip('.'); ext={'jpeg':'jpg'}.get(ext,ext)
valid=(ext=='png' and b.startswith(b'\x89PNG\r\n\x1a\n')) or (ext=='jpg' and b.startswith(b'\xff\xd8\xff')) or (ext=='webp' and b[:4]==b'RIFF' and b[8:12]==b'WEBP')
if not valid or len(b)>8*1024*1024: p.error('PNG/JPG/WebP 8MB以下が必要')
if not a.name.strip() or len(a.name)>80: p.error('名前は1〜80文字')
h=hashlib.sha256(b).hexdigest()[:20]; items=json.loads(c.read_text()); ident='manual-'+h
if any(x['id']==ident for x in items): p.error('同一画像は登録済み')
f=h+'.'+ext; (d/f).write_bytes(b); items.append(dict(id=ident,name=a.name.strip(),rank=a.rank,type=a.type,file=f)); tmp=c.with_suffix('.tmp'); tmp.write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n'); tmp.replace(c); print('登録成功:',ident)
