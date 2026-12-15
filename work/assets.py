import concurrent.futures,subprocess
def dl(pair):
 name,url=pair
 subprocess.run(['curl.exe','--retry','2','-fsSL',url,'-o',name+'.jpg'])
assets=[(i,f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{i}/{i}_diff_1k.jpg') for i in ('asphalt_02','grass_ground','herringbone_pavement','leafy_grass','asphalt_04')]
assets += [(i,f'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/{i}.jpg') for i in ('kloofendal_48d_partly_cloudy_puresky','qwantani_night_puresky','qwantani_afternoon_puresky')]
list(concurrent.futures.ThreadPoolExecutor(8).map(dl,assets))
