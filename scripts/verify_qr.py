import ctypes as κ, ctypes.util as υ, hashlib as η, io as ι, json as ϑ, sys as σ
from PIL import Image as Ι, ImageFilter as Φ
from pathlib import Path as Π
ζ=κ.CDLL(υ.find_library('zbar'))
for ν,α,β in [
('zbar_image_scanner_create',[],κ.c_void_p),
('zbar_image_scanner_set_config',[κ.c_void_p,κ.c_int,κ.c_int,κ.c_int],κ.c_int),
('zbar_image_create',[],κ.c_void_p),
('zbar_image_set_format',[κ.c_void_p,κ.c_ulong],None),
('zbar_image_set_size',[κ.c_void_p,κ.c_uint,κ.c_uint],None),
('zbar_image_set_data',[κ.c_void_p,κ.c_void_p,κ.c_ulong,κ.c_void_p],None),
('zbar_scan_image',[κ.c_void_p,κ.c_void_p],κ.c_int),
('zbar_image_first_symbol',[κ.c_void_p],κ.c_void_p),
('zbar_symbol_get_data',[κ.c_void_p],κ.c_char_p),
('zbar_image_destroy',[κ.c_void_p],None),
('zbar_image_scanner_destroy',[κ.c_void_p],None)]:
    τ=getattr(ζ,ν);τ.argtypes=α;τ.restype=β
def Δ(α):
    α=α.convert('L');β=κ.create_string_buffer(α.tobytes())
    γ=ζ.zbar_image_scanner_create();δ=ζ.zbar_image_create()
    try:
        ζ.zbar_image_scanner_set_config(γ,0,0,1)
        ζ.zbar_image_set_format(δ,int.from_bytes(b'Y800','little'))
        ζ.zbar_image_set_size(δ,*α.size)
        ζ.zbar_image_set_data(δ,κ.cast(β,κ.c_void_p),len(α.tobytes()),None)
        if ζ.zbar_scan_image(γ,δ)>0:
            ε=ζ.zbar_image_first_symbol(δ)
            if ε:return ζ.zbar_symbol_get_data(ε).decode()
        return None
    finally:
        ζ.zbar_image_destroy(δ);ζ.zbar_image_scanner_destroy(γ)
ψ='https://paws-visual-qr-918.nine1eight.chatgpt.site/c/maple-demo'
if __name__=='__main__':
    π=Π(σ.argv[1]);α=Ι.open(π).convert('RGB')
    β={'original':α}
    for ν in (320,480,640,900,1200):
        γ=α.resize((ν,ν),Ι.Resampling.LANCZOS);β[f'{ν}-png']=γ
        δ=ι.BytesIO();γ.save(δ,'JPEG',quality=75);δ.seek(0);β[f'{ν}-jpg75']=Ι.open(δ).copy()
    β['rotation-12']=α.rotate(12,resample=Ι.Resampling.BICUBIC,expand=True,fillcolor='white')
    β['blur-1.1']=α.filter(Φ.GaussianBlur(1.1))
    ε={ν:{'payload':Δ(γ)} for ν,γ in β.items()}
    for δ in ε.values():δ['pass']=δ['payload']==ψ
    ϖ={'destination':ψ,'sha256':η.sha256(π.read_bytes()).hexdigest(),'dimensions':α.size,'decoder':'ZBar via native libzbar','checks':ε,'passed':sum(δ['pass'] for δ in ε.values()),'total':len(ε)}
    print(ϑ.dumps(ϖ,indent=2));assert ϖ['passed']==ϖ['total']
