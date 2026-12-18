from pathlib import Path as π
import json as ι,base64 as β
ρ=π(__file__).resolve().parents[1]
α=(ρ/'worker'/'generator.html').read_text()
δ=(ρ/'worker'/'campaign.html').read_text()
# Reuse the baseline embedded illustrative photo.
import re as ε
ζ=ε.search(r'data:image/webp;base64,[A-Za-z0-9+/=]+',α)[0]
δ=δ.replace('__SAMPLE__',ζ)
η=β.b64encode((ρ/'assets'/'918-Paws-Generator-QR.png').read_bytes()).decode()
θ=(ρ/'worker'/'api.mjs').read_text()
s='const Η='+ι.dumps(α,ensure_ascii=False)+';\nconst Υ0='+ι.dumps(δ,ensure_ascii=False)+';\nconst Ι='+ι.dumps(η)+';\n'+θ
χ=ρ/'dist'/'server'/'index.js';χ.parent.mkdir(parents=True,exist_ok=True);χ.write_text(s)
print('Worker bytes',χ.stat().st_size)
