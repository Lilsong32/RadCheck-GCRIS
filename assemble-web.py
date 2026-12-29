"""Rebuild the public-only userscript with the shared desktop rules."""
from pathlib import Path
import re, sys
root = Path(__file__).resolve().parent
core = (root/'desktop/Core.js').read_text(encoding='utf-8-sig')
shared = core[core.index('// lexicon-v4:start'):core.index('function runLocal(')]
template = (root/'web.template.js').read_text(encoding='utf8')
marker = '/*SHARED_CHECKS*/\n'
assert template.count(marker)==1
source = template.replace(marker,shared)
assert re.findall(r'^// @(?:include|match)\s+(.+)$',source,re.M)==['https://www.imagingunion.com/*']
assert not re.search(r'(?:[0-9]{1,3}\\?\.){3}[0-9]{1,3}|(?:consulGroupId:|groupId=)\d+',source)
path = root/'RadCheck-Viewer.user.js'
if '--check' in sys.argv:
    assert source == path.read_text(encoding='utf8'), 'Rebuild web script'
else:
    path.write_bytes(source.encode('utf8'))
