import json,html,hashlib,re
from pathlib import Path
root=Path(__file__).resolve().parents[1]; items=json.loads((root/'site-data.json').read_text())
(root/'sites.js').write_text('window.SITES = '+json.dumps(items,ensure_ascii=False,indent=2)+';\n')
# Refresh generated data after sync without requiring a manual browser-cache clear.
index = root/'index.html'
markup = index.read_text()
for asset in ('sites.js','app.js'):
 digest = hashlib.sha256((root/asset).read_bytes()).hexdigest()[:12]
 markup = re.sub(r'src="'+re.escape(asset)+r'(?:\?v=[^"]*)?"', 'src="'+asset+'?v='+digest+'"', markup)
index.write_text(markup)

sections=['游戏交互与作品集','智能座舱与 HMI','设计与创意工具','AI 与工作流','商业与职业研究','生活与知识探索']
tier_rank={'S':0,'A':1,'B':2,'C':3}
tier_label={'S':'旗舰','A':'精选','B':'实用','C':'实验'}
e=html.escape
out=['<div align="center">','', '# 你好，我是吴林骏', '', '游戏交互 · 智能座舱 · 设计研究 · 创意实践', '', '用首页截图与项目图解，找到一个值得探索的想法。', '', '**[浏览完整网站图集](https://wulinjun007.github.io/wulinjun007/)**　 ·　 **[搜索所有仓库](https://github.com/wulinjun007?tab=repositories)**', '', f'<sub>收录 {len(items)} 个公开可访问网站 · 6 大类型 · 4 级价值 · 截图采集于 2026 年 12 月</sub>', '', '</div>', '', '---', '', '### 选择感兴趣的方向', '', '　·　'.join(f'[{s}](#{["游戏交互与作品集","智能座舱与-hmi","设计与创意工具","ai-与工作流","商业与职业研究","生活与知识探索"][i]})' for i,s in enumerate(sections)), '']
for cat in sections:
 out += ['---','',f'## {cat}','']
 group=sorted([x for x in items if x['category']==cat], key=lambda x: tier_rank.get(x.get('tier','B'), 9))
 for start in range(0,len(group),2):
  chunk=group[start:start+2]
  out += ['<table><tr>']
  for x in chunk:
   out += ['<td width="50%" valign="top">',f'<a href="{e(x["url"],quote=True)}"><img src="assets/{e(x["image"],quote=True)}" width="100%" alt="{e(x.get("image_alt", x["title"] + " 网站首页截图"),quote=True)}"></a>',f'<br><strong>{e(x["title"])}</strong> <sub>{e(x.get("tier","B"))} · {e(tier_label.get(x.get("tier","B"), "实用"))}</sub>',f'<br><sub>{e(x["description"])}</sub>',f'<br><br><a href="{e(x["url"],quote=True)}">访问网站 ↗</a>　·　<a href="{e(x["repo"],quote=True)}">查看仓库 ↗</a>','</td>']
  if len(chunk)==1:out += ['<td width="50%"></td>']
  out += ['</tr></table>','']
out += ['---','','<div align="center">网站截图反映采集时的首页，项目图解另有标注；内容可能持续更新。<br><sub>本页展示公开可访问的站点，完整盘点与验证记录见 <a href="docs/quality.md">项目说明</a>。</sub></div>','']
(root/'README.md').write_text('\n'.join(out))
